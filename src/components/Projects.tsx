"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { projects, categoryLabels, type Project } from "@/data/projects";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import PillButton from "./Button";
import WorkShot from "./WorkShot";

const FEATURED = ["orbitos", "ember-no-18", "perspective-visuals", "fitsocial-waitlist", "luma-atelier"];
const featured = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter(
    (p): p is Project => !!p && !!p.image
);

/** One card in the sticky stack. Shrinks and dims as later cards slide over it. */
function StackCard({
    p,
    i,
    total,
    progress,
}: {
    p: Project;
    i: number;
    total: number;
    progress: MotionValue<number>;
}) {
    const reduce = useReducedMotion();
    const start = i / total;
    const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : 1 - (total - 1 - i) * 0.045]);
    const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.55]);

    return (
        <div className="sticky top-0 flex h-[86vh] items-start justify-center pt-[12vh]">
            <motion.div
                style={{ scale, top: i * 22 }}
                className="relative w-full origin-top will-change-transform"
            >
                <Link
                    href={p.href || `/projects/${p.slug}`}
                    target={p.href ? "_blank" : undefined}
                    rel={p.href ? "noopener noreferrer" : undefined}
                    className="group relative block h-[64vh] min-h-[420px] max-h-[680px] w-full overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#141516]"
                >
                    <WorkShot
                        src={p.image!}
                        alt={`${p.name} homepage`}
                        sizes="(min-width: 1280px) 1280px, 100vw"
                        priority={i === 0}
                        className="scale-[1.02] group-hover:scale-100"
                    />

                    {/* Legibility: dark from the bottom, light vignette on top */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1011] from-10% via-[#0f1011]/75 via-45% to-[#0f1011]/0" />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />

                    {/* Dims as the next card covers this one */}
                    <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#0f1011]" />

                    {/* Top row */}
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6 sm:p-9">
                        <span className="rounded-full bg-black/45 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white/80 backdrop-blur-md">
                            {categoryLabels[p.category]} · {p.year}
                        </span>
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-ink backdrop-blur-md transition-[background-color,color,transform] duration-500 ease-out group-hover:rotate-45 group-hover:bg-ink group-hover:text-black">
                            <ArrowUpRight size={19} />
                        </span>
                    </div>

                    {/* Bottom content */}
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-6 sm:p-10 md:flex-row md:items-end md:justify-between">
                        <div className="max-w-xl">
                            <p className="eyebrow mb-4 text-white/60">
                                {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {p.type}
                            </p>
                            <h3 className="display text-[44px] sm:text-[64px] lg:text-[76px] text-ink transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
                                {p.name}
                            </h3>
                        </div>
                        <ul className="flex flex-wrap gap-2 md:justify-end md:max-w-[320px]">
                            {p.stack.map((t) => (
                                <li
                                    key={t}
                                    className="rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/80 backdrop-blur-md"
                                >
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Link>
            </motion.div>
        </div>
    );
}

export default function Projects() {
    const stackRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

    return (
        <section id="projects" className="w-full pt-24 sm:pt-36 pb-16 px-5 sm:px-8">
            <div className="mx-auto max-w-[1280px]">
                <div className="mb-4 sm:mb-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <Reveal>
                            <p className="eyebrow mb-6">Selected work</p>
                        </Reveal>
                        <SplitReveal
                            italicWords={1}
                            text="Live products, shipped and running."
                            className="display text-[44px] sm:text-[64px] lg:text-[80px] text-ink"
                        />
                    </div>
                    <Reveal delay={0.2}>
                        <PillButton href="/projects" variant="ghost">
                            View all work
                        </PillButton>
                    </Reveal>
                </div>

                <div ref={stackRef} className="relative">
                    {featured.map((p, i) => (
                        <StackCard key={p.slug} p={p} i={i} total={featured.length} progress={scrollYProgress} />
                    ))}
                </div>
            </div>
        </section>
    );
}
