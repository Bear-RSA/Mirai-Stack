"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Workflow, Globe, Layers } from "lucide-react";

const cards = [
    {
        label: "SaaS",
        icon: Cloud,
        title: "OrbitOS is live",
        body: "A workspace and ops console for South African studios, built on Next.js and Firebase.",
    },
    {
        label: "Automation",
        icon: Workflow,
        title: "Leads caught after hours",
        body: "NightSwitch qualifies and books enquiries while the team is asleep.",
    },
    {
        label: "Web",
        icon: Globe,
        title: "Fast, findable websites",
        body: "Sites engineered for speed and search, from restaurants to retail.",
    },
    {
        label: "Architecture",
        icon: Layers,
        title: "Built to scale from day one",
        body: "Clean data models, secure infrastructure and automated deploys.",
    },
];

// Card poses by depth. 0 is the front card, 3 is the one falling away.
const poses = [
    { opacity: 1, x: 0, y: "0%", rotate: 0, scale: 1, filter: "blur(0px)", zIndex: 3 },
    { opacity: 0.45, x: 10, y: "0%", rotate: 3, scale: 1, filter: "blur(0px)", zIndex: 2 },
    { opacity: 0.45, x: 4, y: "0%", rotate: -3, scale: 1, filter: "blur(0px)", zIndex: 1 },
    { opacity: 0, x: 30, y: "160%", rotate: 40, scale: 0.96, filter: "blur(5px)", zIndex: 4 },
];

export default function HeroCardStack() {
    const reduce = useReducedMotion();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (reduce) return;
        const id = setInterval(() => setIndex((i) => (i + 1) % cards.length), 3600);
        return () => clearInterval(id);
    }, [reduce]);

    return (
        <div className="relative w-full max-w-[420px] mx-auto">
            {/* Panel the cards sit in */}
            <div className="glass relative rounded-[28px] p-5 sm:p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                    <span className="eyebrow">Mirai Stack · Live</span>
                    <span className="text-xs text-ink-muted">
                        All systems running
                    </span>
                </div>

                <p className="display text-[34px] sm:text-[40px] text-ink mb-8">
                    <em>What</em> we ship
                </p>

                <div className="relative h-[176px]">
                    {cards.map((card, i) => {
                        // depth: 0 front, 1 and 2 behind, 3 = the one that just left
                        const depth = (i - index + cards.length) % cards.length;
                        const { zIndex, ...base } = depth === cards.length - 1 ? poses[3] : poses[depth];
                        // The card re-entering at the back drops in from above instead of
                        // climbing back up from where it fell.
                        const target =
                            depth === 2
                                ? { ...base, y: ["-18%", "0%"], opacity: [0, 0.45], rotate: [-7, -3], filter: ["blur(5px)", "blur(0px)"] }
                                : base;
                        const pose = { zIndex };
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.title}
                                initial={false}
                                animate={target}
                                transition={{
                                    duration: depth === cards.length - 1 ? 0.75 : 0.8,
                                    ease: depth === cards.length - 1 ? [0.55, 0, 1, 0.45] : [0.16, 1, 0.3, 1],
                                }}
                                style={{ zIndex: pose.zIndex }}
                                className="absolute inset-x-0 top-0 rounded-2xl bg-[#1b1c1e] border border-white/[0.08] p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]"
                                aria-hidden={depth !== 0}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] text-ink">
                                        <Icon size={15} />
                                    </span>
                                    <span className="eyebrow">{card.label}</span>
                                </div>
                                <p className="text-[17px] font-medium text-ink mb-1.5">{card.title}</p>
                                <p className="text-[14px] leading-relaxed text-ink-muted">{card.body}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
