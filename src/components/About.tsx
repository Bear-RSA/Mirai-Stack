"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const statement =
    "Mirai Stack is a software engineering studio building scalable platforms across social technology, education and automation, so organisations can innovate faster, automate operations and scale.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
    const opacity = useTransform(progress, range, [0.15, 1]);
    return <motion.span style={{ opacity }}>{children}</motion.span>;
}

// Each word brightens as the paragraph scrolls through the viewport.
export default function About() {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
    const words = statement.split(" ");

    return (
        <section id="about" className="w-full py-28 sm:py-44 px-5 sm:px-8">
            <div className="mx-auto max-w-[1280px]">
                <p className="eyebrow mb-10">About the studio</p>
                <p ref={ref} className="display max-w-[1100px] text-[34px] sm:text-[52px] lg:text-[64px] leading-[1.08] text-ink" aria-label={statement}>
                    {words.map((w, i) => {
                        const start = i / words.length;
                        const end = start + 1 / words.length;
                        return (
                            <span key={i} aria-hidden="true">
                                <Word progress={scrollYProgress} range={[start, end]}>
                                    {w}
                                </Word>{" "}
                            </span>
                        );
                    })}
                </p>
            </div>
        </section>
    );
}
