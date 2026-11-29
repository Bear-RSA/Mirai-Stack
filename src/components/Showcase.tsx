"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
    motion,
    animate,
    useMotionValue,
    useScroll,
    useTransform,
    useReducedMotion,
    type MotionValue,
} from "framer-motion";

import { projects, type Project } from "@/data/projects";
import Reveal from "./Reveal";

type Shot = Project & { image: string };

const shots = projects.filter((p): p is Shot => !!p.image);
// Two rows, each long enough to keep the screen full while it slides.
const rowA = [...shots.slice(0, 5), ...shots.slice(0, 5)];
const rowB = [...shots.slice(4), ...shots.slice(4), ...shots.slice(0, 1)];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function Tile({ p }: { p: Shot }) {
    return (
        <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            draggable={false}
            className="group relative block aspect-[16/10] w-[280px] sm:w-[400px] lg:w-[460px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141516]"
        >
            <Image
                src={p.image}
                alt=""
                fill
                draggable={false}
                sizes="(min-width: 1024px) 460px, (min-width: 640px) 400px, 280px"
                className="pointer-events-none select-none object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute bottom-4 left-4 translate-y-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {p.name}
            </span>
        </a>
    );
}

/**
 * One row. Its position is the page-scroll offset plus whatever the visitor
 * has dragged, swiped or trackpad-scrolled, kept inside the row's edges.
 */
function Row({
    items,
    progress,
    range,
}: {
    items: Shot[];
    progress: MotionValue<number>;
    range: [number, number];
}) {
    const ref = useRef<HTMLDivElement>(null);
    const width = useMotionValue(0);
    const viewport = useMotionValue(0);
    const manual = useMotionValue(0);
    const moved = useRef(false);
    const panStart = useRef(0);

    // Scroll-linked offset in px (a fraction of the row's width).
    const fromScroll = useTransform(() => {
        const t = progress.get();
        return (range[0] + (range[1] - range[0]) * t) * width.get();
    });
    const minX = () => Math.min(0, viewport.get() - width.get());
    const x = useTransform(() => clamp(fromScroll.get() + manual.get(), minX(), 0));

    // Keep the manual offset within what can actually be shown right now.
    const setManual = (v: number) => {
        const s = fromScroll.get();
        manual.set(clamp(v, minX() - s, -s));
    };

    useEffect(() => {
        const el = ref.current;
        const parent = el?.parentElement;
        if (!el || !parent) return;
        const measure = () => {
            width.set(el.scrollWidth);
            viewport.set(parent.clientWidth);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        ro.observe(parent);

        // Sideways trackpad swipes and shift + mouse wheel.
        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
            e.preventDefault();
            e.stopPropagation();
            manual.stop();
            setManual(manual.get() - e.deltaX);
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => {
            ro.disconnect();
            el.removeEventListener("wheel", onWheel);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <motion.div
            ref={ref}
            style={{ x, touchAction: "pan-y" }}
            className="flex w-max cursor-grab gap-4 select-none active:cursor-grabbing"
            onPointerDown={() => {
                moved.current = false;
            }}
            onPanStart={() => {
                moved.current = true;
                manual.stop();
                panStart.current = manual.get();
            }}
            onPan={(_, info) => setManual(panStart.current + info.offset.x)}
            onPanEnd={(_, info) => {
                // Glide on a little after letting go.
                const s = fromScroll.get();
                const target = clamp(manual.get() + info.velocity.x * 0.35, minX() - s, -s);
                animate(manual, target, { duration: 0.9, ease: [0.23, 1, 0.32, 1] });
            }}
            onClickCapture={(e) => {
                // A drag that ends on a tile shouldn't open it.
                if (moved.current) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }}
        >
            {items.map((p, i) => (
                <Tile key={i} p={p} />
            ))}
        </motion.div>
    );
}

/** Two rows of live project homepages that slide with the page, and can be dragged sideways. */
export default function Showcase() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

    const tilt = useTransform(scrollYProgress, [0, 0.45], reduce ? [0, 0] : [18, 0]);
    const lift = useTransform(scrollYProgress, [0, 0.45], reduce ? [1, 1] : [0.92, 1]);

    return (
        <section ref={ref} aria-label="Recently shipped" className="relative w-full overflow-hidden py-20 sm:py-28">
            <Reveal className="mb-12 sm:mb-16 flex flex-col items-center px-5 text-center">
                <p className="eyebrow mb-4">Recently shipped</p>
                <p className="display max-w-2xl text-[32px] sm:text-[44px] text-ink">
                    <em>Ten</em> live sites and products, in production today.
                </p>
                <p className="mt-5 text-sm text-ink-faint">Drag or swipe the rows to look around.</p>
            </Reveal>

            <div style={{ perspective: 1400 }}>
                <motion.div
                    style={{ rotateX: tilt, scale: lift, transformOrigin: "50% 0%" }}
                    className="flex flex-col gap-4 will-change-transform"
                >
                    <Row items={rowA} progress={scrollYProgress} range={reduce ? [-0.1, -0.1] : [0, -0.28]} />
                    <Row items={rowB} progress={scrollYProgress} range={reduce ? [-0.2, -0.2] : [-0.34, -0.06]} />
                </motion.div>
            </div>

            {/* Fade the rows into the page at both edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[12vw] bg-gradient-to-r from-[#0f1011] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[12vw] bg-gradient-to-l from-[#0f1011] to-transparent" />
        </section>
    );
}
