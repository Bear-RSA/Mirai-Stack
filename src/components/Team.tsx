"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X, ArrowUpRight } from "lucide-react";

import { EASE_OUT } from "@/lib/motion";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";
import SplitReveal from "./SplitReveal";

interface TeamMember {
    name: string;
    role: string;
    bio: string;
}

const team: TeamMember[] = [
    {
        name: "Masibonge S. Mdlalose",
        role: "Co-Founder | Director of Engineering & Systems Architecture",
        bio: "Masibonge leads engineering execution and technical architecture at Mirai Stack. He oversees platform engineering, infrastructure design, performance optimization, and system reliability, ensuring that every product is built on a strong and scalable technical foundation.\n\nWith a focus on clean architecture and long-term system stability, he designs the backend infrastructure and core technologies that power Mirai Stack’s platforms. His approach combines strong technical discipline with product-focused thinking, enabling the company to build digital platforms that are secure, efficient, and built to scale.",
    },
    {
        name: "Siyanda Simelane",
        role: "Co-Founder | Director of Operations",
        bio: "Siyanda leads operational strategy and client engagement at Mirai Stack, ensuring that the company’s projects and partnerships are delivered with precision and professionalism. He oversees organizational structure, operational workflows, and stakeholder coordination across the company’s platform initiatives.\n\nBy managing client relationships from initial engagement through delivery, Siyanda ensures that Mirai Stack’s technical capabilities translate into measurable business outcomes. His disciplined approach to operations provides the structure and clarity required to support scalable growth and long-term partnerships.",
    },
    {
        name: "Nhlanhla Ngcobo",
        role: "Co-Founder | Director of Innovation & Product Strategy",
        bio: "Nhlanhla leads product innovation and strategic direction at Mirai Stack, driving the development of new digital platforms and technology initiatives. He focuses on identifying emerging opportunities, shaping product vision, and translating market insights into scalable platform concepts.\n\nWith a forward-thinking and research-driven approach, Nhlanhla guides product ideation, feature architecture, and long-term innovation strategy. His work ensures that Mirai Stack’s platforms are designed to align with evolving market demands while maintaining a clear path toward sustainable growth and technological advancement.",
    },
];

const MemberCard = ({ member, onClick }: { member: TeamMember; onClick: () => void }) => (
    <button
        onClick={onClick}
        className="group relative flex h-full w-full flex-col rounded-[24px] border border-white/[0.07] bg-white/[0.03] p-7 sm:p-9 text-left transition-colors duration-500 hover:bg-white/[0.05]"
    >
        <div className="mb-10 flex items-start justify-end">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-muted transition-[background-color,color,transform] duration-500 ease-out group-hover:rotate-45 group-hover:bg-ink group-hover:text-black">
                <ArrowUpRight size={16} />
            </span>
        </div>
        <h3 className="display text-[32px] sm:text-[36px] text-ink mb-3">{member.name}</h3>
        <p className="eyebrow mb-6 leading-relaxed">{member.role.replace("Co-Founder | ", "Co-founder · ")}</p>
        <p className="mt-auto text-[15px] leading-relaxed text-ink-muted line-clamp-3">{member.bio}</p>
    </button>
);

export default function Team() {
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    React.useEffect(() => {
        const handleScroll = () => {
            if (selectedMember) {
                setSelectedMember(null);
            }
        };

        if (selectedMember) {
            window.addEventListener("scroll", handleScroll, { passive: true });
        }

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [selectedMember]);

    return (
        <section
            id="team"
            className={`w-full py-24 sm:py-36 px-5 sm:px-8 relative ${selectedMember ? "z-[60]" : "z-10"}`}
        >
            <div className="mx-auto max-w-[1280px]">
                <div className="mx-auto mb-16 sm:mb-24 max-w-3xl text-center">
                    <Reveal>
                        <p className="eyebrow mb-6">Leadership</p>
                    </Reveal>
                    <SplitReveal
                        italicWords={1}
                        text="Founders who build, not just advise."
                        className="display text-[44px] sm:text-[64px] lg:text-[80px] text-ink"
                    />
                </div>

                <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {team.map((member) => (
                        <RevealItem
                            key={member.name}
                            className="flex h-full"
                        >
                            <MemberCard member={member} onClick={() => setSelectedMember(member)} />
                        </RevealItem>
                    ))}
                </RevealGroup>
            </div>

            <AnimatePresence>
                {selectedMember && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        onClick={() => setSelectedMember(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, transform: "translateY(12px) scale(0.96)" }}
                            animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
                            exit={{ opacity: 0, transform: "translateY(12px) scale(0.96)", transition: { duration: 0.15, ease: EASE_OUT } }}
                            transition={{ duration: 0.25, ease: EASE_OUT }}
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedMember.name}
                            onClick={(e) => e.stopPropagation()}
                            className="flex flex-col max-w-3xl w-full max-h-[85vh] bg-[#161718] p-6 sm:p-8 md:p-14 rounded-[28px] border border-white/[0.08] relative shadow-2xl overflow-hidden"
                        >
                            <button
                                onClick={() => setSelectedMember(null)}
                                aria-label="Close" className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.06] border border-white/10 text-ink-muted hover:text-ink transition-colors z-10"
                            >
                                <X size={20} />
                            </button>

                            <div data-lenis-prevent className="flex flex-col h-full overflow-y-auto custom-scrollbar pr-2 md:pr-4">
                                <div className="mb-10 mt-4">
                                    <h2 className="display text-[40px] sm:text-[56px] mb-4 pr-8 text-ink">{selectedMember.name}</h2>
                                    <p className="eyebrow">
                                        {selectedMember.role}
                                    </p>
                                </div>

                                <div className="flex-1 pb-8">
                                    <p className="text-ink-muted text-[16px] md:text-lg leading-relaxed whitespace-pre-wrap">
                                        {selectedMember.bio}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 pt-8 border-t border-white/[0.08] mt-auto shrink-0">
                                    <a
                                        href={`mailto:partnerships@miraistack.co.za`}
                                        aria-label="Email" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-ink-muted hover:text-black hover:bg-ink transition-colors"
                                    >
                                        <Mail size={20} />
                                    </a>
                                    <span className="text-sm text-ink-muted">Get in touch</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
