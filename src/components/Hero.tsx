"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";
import SplitReveal from "./SplitReveal";
import PillButton from "./Button";
import HeroCardStack from "./HeroCardStack";

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, ease: EASE_OUT, delay },
});

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

    // Depth on scroll: copy rises and fades, the card stack lags behind.
    const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
    const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15]);
    const stackY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
    const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 200]);

    // Cursor spotlight, written straight to CSS variables (no re-renders).
    const onMove = (e: React.MouseEvent<HTMLElement>) => {
        const el = ref.current;
        if (!el || reduce) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    return (
        <section
            ref={ref}
            onMouseMove={onMove}
            className="hero-spot relative w-full overflow-hidden pt-32 sm:pt-40 pb-20 sm:pb-28"
        >
            {/* Drifting colour fields */}
            <motion.div aria-hidden style={{ y: glowY }} className="pointer-events-none absolute inset-0">
                <div className="aurora aurora-a" />
                <div className="aurora aurora-b" />
                <div className="aurora aurora-c" />
            </motion.div>

            {/* Follows the cursor */}
            <div aria-hidden className="hero-spot-light pointer-events-none absolute inset-0" />

            <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
                <motion.div style={{ y: copyY, opacity: copyOpacity }}>
                    <motion.p {...fadeUp(0.05)} className="display italic text-[22px] sm:text-[26px] tracking-normal text-ink-muted mb-6">
                        Software engineering studio
                    </motion.p>

                    <SplitReveal
                        as="h1"
                        onMount
                        delay={0.15}
                        italicWords={1}
                        text="Building the future, one stack at a time."
                        className="display text-[52px] sm:text-[76px] lg:text-[96px] text-ink mb-8"
                    />

                    <motion.p
                        {...fadeUp(0.75)}
                        className="max-w-[520px] text-[17px] sm:text-[19px] leading-relaxed text-ink-muted mb-10"
                    >
                        We design and engineer SaaS platforms, automation systems and websites for teams that need
                        software to just work.
                    </motion.p>

                    <motion.div {...fadeUp(0.9)} className="flex flex-col sm:flex-row gap-3">
                        <PillButton href="/#contact">Start a project</PillButton>
                        <PillButton href="/#projects" variant="ghost" arrow={false}>
                            See our work
                        </PillButton>
                    </motion.div>
                </motion.div>

                <motion.div style={{ y: stackY }}>
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.5 }}
                    >
                        <HeroCardStack />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
