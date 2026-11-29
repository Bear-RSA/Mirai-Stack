"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";

const navLinks = [
    { name: "Services", href: "/#services" },
    { name: "Work", href: "/#projects" },
    { name: "Process", href: "/#process" },
    { name: "About", href: "/#about" },
];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);

    // Hide while scrolling down, reveal on any scroll up.
    useMotionValueEvent(scrollY, "change", (y) => {
        const prev = scrollY.getPrevious() ?? 0;
        setScrolled(y > 24);
        setHidden(y > 240 && y > prev && !open);
    });

    return (
        <motion.header
            animate={{ y: hidden ? "-110%" : "0%" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="fixed inset-x-0 top-0 z-50"
        >
            <div
                className={`transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${
                    scrolled || open
                        ? "bg-[#0f1011]/75 backdrop-blur-xl border-white/[0.06]"
                        : "bg-transparent border-transparent"
                }`}
            >
                <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
                    <Link href="/" className="flex items-center gap-2.5 text-ink" onClick={() => setOpen(false)}>
                        <span className="relative h-7 w-7">
                            <Image src="/brand/logo-mark-transparent.png" alt="" fill sizes="28px" className="object-contain scale-[1.35]" priority />
                        </span>
                        <span className="text-[17px] font-medium tracking-tight">Mirai Stack</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-9">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-[15px] text-ink-muted hover:text-ink transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-5">
                        <Link href="/projects" className="text-[15px] text-ink-muted hover:text-ink transition-colors">
                            All projects
                        </Link>
                        <Link
                            href="/#contact"
                            className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-black hover:bg-white active:scale-[0.97] transition-[background-color,transform]"
                        >
                            Start a project
                        </Link>
                    </div>

                    <button
                        className="md:hidden -mr-2 flex h-11 w-11 items-center justify-center"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                    >
                        <span className="relative block h-3 w-5">
                            <span
                                className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-300 ${
                                    open ? "top-1.5 rotate-45" : "top-0"
                                }`}
                            />
                            <span
                                className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-300 ${
                                    open ? "top-1.5 -rotate-45" : "top-3"
                                }`}
                            />
                        </span>
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                        exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="md:hidden absolute inset-x-0 top-full h-[calc(100dvh-64px)] bg-[#0f1011] px-5 pt-6"
                    >
                        <motion.ul
                            initial="hidden"
                            animate="visible"
                            variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
                            className="flex flex-col"
                        >
                            {[...navLinks, { name: "All projects", href: "/projects" }].map((link) => (
                                <motion.li
                                    key={link.name}
                                    variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                                    transition={{ duration: 0.4, ease: EASE_OUT }}
                                    className="border-b border-white/[0.06]"
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className="display block py-4 text-4xl text-ink"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                        <Link
                            href="/#contact"
                            onClick={() => setOpen(false)}
                            className="mt-8 block rounded-full bg-ink py-4 text-center text-base font-medium text-black"
                        >
                            Start a project
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
