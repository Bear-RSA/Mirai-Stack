"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

type Tag = "h1" | "h2" | "h3" | "p";

interface SplitRevealProps {
    text: string;
    as?: Tag;
    className?: string;
    /** Set the first N words in italics (the Origin-style accent). */
    italicWords?: number;
    delay?: number;
    stagger?: number;
    /** Animate on mount instead of when scrolled into view. */
    onMount?: boolean;
}

const word: Variants = {
    hidden: { opacity: 0, y: "0.45em", filter: "blur(10px)" },
    visible: { opacity: 1, y: "0em", filter: "blur(0px)" },
};

const wordReduced: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

// Word-by-word blur-in. Each word fades up out of a blur, staggered.
export default function SplitReveal({
    text,
    as = "h2",
    className = "",
    italicWords = 0,
    delay = 0,
    stagger = 0.07,
    onMount = false,
}: SplitRevealProps) {
    const reduce = useReducedMotion();
    const MotionTag = motion[as];
    const words = text.split(" ");

    const trigger = onMount
        ? { animate: "visible" as const }
        : { whileInView: "visible" as const, viewport: { once: true, margin: "-10% 0px" } };

    return (
        <MotionTag
            className={className}
            initial="hidden"
            {...trigger}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
            aria-label={text}
        >
            {words.map((w, i) => {
                const content = i < italicWords ? <em>{w}</em> : w;
                return (
                    <span key={`${w}-${i}`} aria-hidden="true" className="inline-block whitespace-pre">
                        <motion.span
                            className="inline-block will-change-[transform,filter,opacity]"
                            variants={reduce ? wordReduced : word}
                            transition={{ duration: 0.7, ease: EASE_OUT }}
                        >
                            {content}
                        </motion.span>
                        {i < words.length - 1 ? " " : ""}
                    </span>
                );
            })}
        </MotionTag>
    );
}
