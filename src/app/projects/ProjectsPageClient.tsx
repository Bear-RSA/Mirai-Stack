"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { projects, categoryLabels } from "@/data/projects";
import type { ProjectCategory } from "@/data/projects";
import { EASE_IN_OUT, EASE_OUT, reveal, revealTransition } from "@/lib/motion";
import WorkShot from "@/components/WorkShot";

type FilterOption = "all" | ProjectCategory;

const filterTabs: { key: FilterOption; label: string }[] = [
    { key: "all", label: "All Projects" },
    { key: "saas", label: "SaaS Platforms" },
    { key: "website", label: "Websites" },
];

export default function ProjectsPageClient() {
    const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

    const filtered = (
        activeFilter === "all"
            ? projects
            : projects.filter((p) => p.category === activeFilter)
    ).sort((a, b) => {
        if (a.status === "Live" && b.status !== "Live") return -1;
        if (a.status !== "Live" && b.status === "Live") return 1;
        return 0;
    });

    return (
        <main className="min-h-screen text-ink">
            {/* Hero */}
            <section className="relative pt-36 sm:pt-44 pb-16 px-5 sm:px-8 overflow-hidden">
                

                <div className="max-w-7xl mx-auto relative z-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors mb-12 group"
                    >
                        <ArrowLeft
                            size={16}
                            className="group-hover:-translate-x-1 transition-transform"
                        />
                        Back to Home
                    </Link>

                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={revealTransition}
                    >
                        <p className="eyebrow mb-6">Portfolio</p>
                        <h1 className="display text-[56px] md:text-[96px] text-ink mb-8">
                            <em>Our</em> work
                        </h1>
                        <p className="text-ink-muted text-lg md:text-xl max-w-2xl leading-relaxed">
                            A curated collection of SaaS platforms and website portfolios — each
                            built with precision engineering and intentional design.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Tabs + Grid */}
            <section className="px-5 sm:px-8 pb-32">
                <div className="max-w-7xl mx-auto">
                    {/* Filter Tabs */}
                    <motion.div
                        variants={reveal}
                        initial="hidden"
                        animate="visible"
                        transition={{ ...revealTransition, delay: 0.1 }}
                        className="flex items-center gap-2 mb-16 p-1.5 bg-white/[0.03] border border-white/[0.08] rounded-full w-max max-w-full overflow-x-auto"
                    >
                        {filterTabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveFilter(tab.key)}
                                className={`relative px-5 sm:px-6 py-2.5 text-sm font-medium rounded-full whitespace-nowrap transition-colors duration-300 ${
                                    activeFilter === tab.key
                                        ? "text-black"
                                        : "text-ink-muted hover:text-ink"
                                }`}
                            >
                                {activeFilter === tab.key && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className="absolute inset-0 bg-ink rounded-full"
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 30,
                                        }}
                                    />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        ))}
                    </motion.div>

                    {/* Project Count */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2, ease: EASE_OUT }}
                        className="eyebrow mb-10"
                    >
                        {filtered.length} Project{filtered.length !== 1 ? "s" : ""}
                    </motion.p>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <AnimatePresence mode="popLayout">
                            {filtered.map((project, index) => {
                                const isLastAndOdd =
                                    index === filtered.length - 1 &&
                                    filtered.length % 2 !== 0;

                                return (
                                    <motion.div
                                        key={project.slug}
                                        layout
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.06,
                                            ease: EASE_OUT,
                                            layout: { duration: 0.3, ease: EASE_IN_OUT },
                                        }}
                                        className={`flex flex-col h-full ${
                                            isLastAndOdd
                                                ? "md:col-span-2 md:w-1/2 md:mx-auto w-full"
                                                : ""
                                        }`}
                                    >
                                        <Link
                                            href={project.href || `/projects/${project.slug}`}
                                            target={project.href ? "_blank" : undefined}
                                            rel={project.href ? "noopener noreferrer" : undefined}
                                            className="flex flex-col h-full"
                                        >
                                            <div
                                                className={`group relative flex flex-col justify-between p-7 sm:p-9 h-full w-full rounded-[24px] border overflow-hidden transition-colors duration-500 ${
                                                    project.image
                                                        ? "min-h-[540px] bg-[#141516] border-white/[0.09] hover:border-white/20"
                                                        : "bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.05]"
                                                }`}
                                            >
                                                {project.image ? (
                                                    <>
                                                        {/* The site's own homepage as the background */}
                                                        <WorkShot
                                                            src={project.image}
                                                            alt={`${project.name} homepage`}
                                                            sizes="(min-width: 768px) 640px, 100vw"
                                                            priority={index < 2}
                                                            className="scale-[1.03] group-hover:scale-100"
                                                        />
                                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1011] from-35% via-[#0f1011]/80 via-60% to-[#0f1011]/10" />
                                                    </>
                                                ) : (
                                                    /* Accent glow */
                                                    <div
                                                        className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-30 transition-[opacity,transform] duration-1000 ease-out group-hover:opacity-80 group-hover:scale-150 ${project.color}`}
                                                    />
                                                )}

                                                <div className={`relative z-10 ${project.image ? "mt-auto pt-48" : ""}`}>
                                                    {/* Category + Status */}
                                                    <div className="flex items-center gap-3 mb-6">
                                                        <span className="eyebrow">
                                                            {categoryLabels[project.category]}
                                                        </span>
                                                        <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                                                            <span className={`w-1.5 h-1.5 rounded-full ${project.status === "Live" ? "bg-emerald-400" : "bg-white/30"}`} />
                                                            {project.status}
                                                        </span>
                                                    </div>

                                                    {/* Title row */}
                                                    <div className="flex items-start justify-between mb-2 gap-4">
                                                        <h3 className="display text-[36px] md:text-[44px] text-ink">
                                                            {project.name}
                                                        </h3>
                                                        <div className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-black transition-[transform,background-color,color] duration-500 ease-out group-hover:rotate-45 shrink-0 mt-1">
                                                            <ArrowUpRight size={18} />
                                                        </div>
                                                    </div>
                                                    <p className="text-ink-faint text-sm mb-5">
                                                        {project.type}
                                                    </p>
                                                    <p className="text-ink-muted leading-relaxed text-[15px] line-clamp-3">
                                                        {project.description}
                                                    </p>
                                                </div>

                                                {/* Footer */}
                                                <div className="relative z-10 flex items-center justify-between mt-10 pt-6 border-t border-white/[0.07]">
                                                    <div className="flex flex-wrap gap-2">
                                                        {project.stack.map((tech) => (
                                                            <span
                                                                key={tech}
                                                                className="px-3 py-1 text-[12px] bg-white/[0.06] text-ink-muted rounded-full"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    <span className="text-xs text-ink-faint font-mono shrink-0 ml-4">
                                                        {project.year}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </main>
    );
}
