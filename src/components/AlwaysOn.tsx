"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Rocket, UserCheck, Activity, Gauge, Mail, ShieldCheck } from "lucide-react";

import { EASE_OUT } from "@/lib/motion";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import PillButton from "./Button";

// Example notifications, illustrating the kind of systems we build.
const toasts = [
    { icon: Rocket, title: "Deployment succeeded", body: "Production build shipped with zero downtime." },
    { icon: UserCheck, title: "New lead qualified", body: "After-hours enquiry booked for 9:00 tomorrow." },
    { icon: Activity, title: "Uptime check passed", body: "All services healthy across regions." },
    { icon: Gauge, title: "Performance audit passed", body: "Core Web Vitals green on every page." },
    { icon: Mail, title: "Weekly report sent", body: "Client dashboard summary delivered." },
    { icon: ShieldCheck, title: "Backups verified", body: "Nightly snapshot restored and checked." },
];

// Four visible slots, newest at the bottom. Older toasts rise, shrink and blur out.
const slots = [
    { y: 0, scale: 1, opacity: 1, filter: "blur(0px)" },
    { y: -78, scale: 0.95, opacity: 0.55, filter: "blur(0px)" },
    { y: -146, scale: 0.9, opacity: 0.25, filter: "blur(0px)" },
    { y: -200, scale: 0.85, opacity: 0, filter: "blur(6px)" },
];

export default function AlwaysOn() {
    const reduce = useReducedMotion();
    const [tick, setTick] = useState(0);

    useEffect(() => {
        if (reduce) return;
        const id = setInterval(() => setTick((t) => t + 1), 2800);
        return () => clearInterval(id);
    }, [reduce]);

    return (
        <section className="w-full py-24 sm:py-36 px-5 sm:px-8">
            <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
                <div>
                    <Reveal>
                        <p className="eyebrow mb-6">Automation</p>
                    </Reveal>
                    <SplitReveal
                        italicWords={1}
                        text="Always-on systems that run while you sleep."
                        className="display text-[44px] sm:text-[64px] lg:text-[76px] text-ink mb-8"
                    />
                    <Reveal delay={0.2}>
                        <p className="max-w-[460px] text-[17px] leading-relaxed text-ink-muted mb-10">
                            We wire your tools together, automate the repetitive work and monitor everything, so the
                            business keeps moving after hours.
                        </p>
                        <PillButton href="/#contact" variant="ghost">
                            Automate a workflow
                        </PillButton>
                    </Reveal>
                </div>

                <Reveal delay={0.1}>
                    <div className="relative mx-auto flex h-[420px] w-full max-w-[480px] items-end justify-center overflow-hidden rounded-[28px] bg-white/[0.03] border border-white/[0.07] px-5 pb-10 sm:px-8">
                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                            style={{ background: "radial-gradient(circle at 50% 100%, rgba(143,184,255,0.10), transparent 65%)" }}
                        />
                        {toasts.map((t, i) => {
                            // age 0 = newest (bottom). Anything older than the last slot waits hidden below.
                            const age = (tick - i + toasts.length * 1000) % toasts.length;
                            const hiddenBelow = age >= slots.length;
                            const target = hiddenBelow
                                ? { y: 90, scale: 1, opacity: 0, filter: "blur(0px)" }
                                : slots[age];
                            return (
                                <motion.div
                                    key={t.title}
                                    initial={false}
                                    animate={target}
                                    transition={{ duration: hiddenBelow ? 0 : 0.7, ease: EASE_OUT }}
                                    style={{ zIndex: 10 - age }}
                                    className="absolute bottom-10 left-5 right-5 sm:left-8 sm:right-8 flex items-center gap-4 rounded-2xl bg-[#1b1c1e]/95 border border-white/[0.08] p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur"
                                    aria-hidden={age !== 0}
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-ink">
                                        <t.icon size={18} strokeWidth={1.6} />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[15px] font-medium text-ink truncate">{t.title}</p>
                                        <p className="text-[13px] text-ink-muted truncate">{t.body}</p>
                                    </div>
                                    <span className="shrink-0 text-[12px] text-ink-faint">now</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
