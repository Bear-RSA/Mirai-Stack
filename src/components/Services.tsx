"use client";

import { motion } from "framer-motion";
import { Cloud, Workflow, Globe } from "lucide-react";

import { EASE_OUT } from "@/lib/motion";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";

const services = [
    {
        n: "01",
        title: "SaaS product development",
        description:
            "End-to-end SaaS from concept to deployment. Cloud-native platforms designed, built and scaled to grow with your business.",
        icon: Cloud,
        tags: ["Product design", "Web apps", "Billing", "Dashboards"],
    },
    {
        n: "02",
        title: "Intelligent automation",
        description:
            "Workflow automation, integrations and AI-driven systems that cut manual work and keep operations running around the clock.",
        icon: Workflow,
        tags: ["Integrations", "AI agents", "Lead capture", "Reporting"],
    },
    {
        n: "03",
        title: "Website design & engineering",
        description:
            "Fast, clear, search-ready websites. Your online presence rebuilt as a structured, high-performing asset.",
        icon: Globe,
        tags: ["Marketing sites", "E-commerce", "SEO", "CMS"],
    },
];

// Track the cursor inside a card so the spotlight and border glow follow it.
const trackSpot = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export default function Services() {
    return (
        <section id="services" className="w-full py-24 sm:py-36 px-5 sm:px-8">
            <div className="mx-auto max-w-[1280px]">
                <div className="mx-auto mb-16 sm:mb-24 max-w-3xl text-center">
                    <Reveal>
                        <p className="eyebrow mb-6">What we do</p>
                    </Reveal>
                    <SplitReveal
                        italicWords={1}
                        text="Software you shouldn't have to think about."
                        className="display text-[44px] sm:text-[64px] lg:text-[80px] text-ink"
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {services.map((s, i) => (
                        <motion.article
                            key={s.title}
                            onMouseMove={trackSpot}
                            initial={{ opacity: 0, y: 60, rotateX: 12 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true, margin: "-10% 0px" }}
                            transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.12 }}
                            style={{ transformPerspective: 1200 }}
                            className="spot-card group relative flex flex-col overflow-hidden rounded-[24px] bg-white/[0.03] border border-white/[0.07] p-7 sm:p-9 transition-colors duration-500 hover:bg-white/[0.045]"
                        >
                            {/* Illustration area */}
                            <div className="relative mb-10 flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-[#141516] border border-white/[0.05]">
                                {/* Slowly turning rings behind the icon */}
                                <div aria-hidden className="orbit absolute h-36 w-36 rounded-full border border-dashed border-white/[0.09]" />
                                <div aria-hidden className="orbit orbit-rev absolute h-24 w-24 rounded-full border border-white/[0.06]">
                                    <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/60" />
                                </div>
                                <div
                                    aria-hidden
                                    className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                                    style={{ background: "radial-gradient(circle at 50% 120%, rgba(127,227,232,0.22), transparent 60%)" }}
                                />
                                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1b1c1e] border border-white/10 text-ink transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-110">
                                    <s.icon size={26} strokeWidth={1.5} />
                                </div>
                                <span className="eyebrow absolute left-4 top-4">{s.n}</span>
                            </div>

                            <h3 className="text-[22px] font-medium tracking-tight text-ink mb-3">{s.title}</h3>
                            <p className="text-[15px] leading-relaxed text-ink-muted mb-8">{s.description}</p>

                            <ul className="mt-auto flex flex-wrap gap-2">
                                {s.tags.map((t) => (
                                    <li
                                        key={t}
                                        className="rounded-full border border-white/[0.08] px-3 py-1 text-[12px] text-ink-muted transition-colors duration-300 group-hover:border-white/[0.14] group-hover:text-ink"
                                    >
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
