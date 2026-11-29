"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";

const steps = [
    {
        title: "Discovery",
        subtitle: "Define the problem",
        description:
            "We study your objectives, users and goals to define the real problem and set the direction for the platform.",
    },
    {
        title: "Architecture",
        subtitle: "Design the system",
        description:
            "We design the architecture, infrastructure and data models so the platform stays reliable as it grows.",
    },
    {
        title: "Design",
        subtitle: "Shape the experience",
        description: "We create clear, intuitive interfaces that feel effortless on every device.",
    },
    {
        title: "Development",
        subtitle: "Engineer the platform",
        description: "We build fast applications with modern frameworks, clean code and sound engineering principles.",
    },
    {
        title: "Deployment",
        subtitle: "Launch with confidence",
        description: "We ship to secure cloud infrastructure with automated pipelines and monitoring from day one.",
    },
    {
        title: "Scale",
        subtitle: "Grow and optimise",
        description: "We keep improving performance and adding capability as your usage grows.",
    },
];

function Step({ step, index }: { step: (typeof steps)[number]; index: number }) {
    const ref = useRef<HTMLLIElement>(null);
    // "Active" while the step sits in the middle band of the viewport.
    const active = useInView(ref, { margin: "-45% 0px -45% 0px" });

    return (
        <li ref={ref} className="relative border-t border-white/[0.07] py-10 sm:py-14">
            <motion.div
                animate={{ opacity: active ? 1 : 0.35 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-4"
            >
                <span className="font-mono text-sm text-ink-muted pt-3">{String(index + 1).padStart(2, "0")}</span>
                <div>
                    <h3 className="display text-[40px] sm:text-[56px] text-ink mb-2">{step.title}</h3>
                    <p className="eyebrow mb-4">{step.subtitle}</p>
                    <p className="max-w-md text-[16px] leading-relaxed text-ink-muted">{step.description}</p>
                </div>
            </motion.div>
        </li>
    );
}

export default function Process() {
    const listRef = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

    return (
        <section id="process" className="w-full py-24 sm:py-36 px-5 sm:px-8">
            <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
                {/* Sticky heading column */}
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <Reveal>
                        <p className="eyebrow mb-6">How we work</p>
                    </Reveal>
                    <SplitReveal
                        italicWords={1}
                        text="From idea to scale, in six steps."
                        className="display text-[44px] sm:text-[64px] lg:text-[76px] text-ink mb-8"
                    />
                    <Reveal delay={0.2}>
                        <p className="max-w-sm text-[17px] leading-relaxed text-ink-muted mb-10">
                            A refined process built for speed, scale and reliability.
                        </p>
                        <div className="hidden lg:block h-px w-full max-w-sm bg-white/10 overflow-hidden">
                            <motion.div style={{ scaleX: progress }} className="h-full w-full origin-left bg-ink" />
                        </div>
                    </Reveal>
                </div>

                <ol ref={listRef}>
                    {steps.map((s, i) => (
                        <Step key={s.title} step={s} index={i} />
                    ))}
                </ol>
            </div>
        </section>
    );
}
