"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Mail, MapPin, ArrowRight } from "lucide-react";

import { EASE_OUT } from "@/lib/motion";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";

type ApiResponse =
    | { success: true; message?: string }
    | { success: false; error?: string };

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    // Prevent “late response overwrites UI” (race condition protection)
    const requestIdRef = useRef(0);

    const safeReadJson = async (res: Response): Promise<ApiResponse | null> => {
        try {
            const text = await res.text();
            if (!text) return null;
            return JSON.parse(text) as ApiResponse;
        } catch {
            return null;
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;

        const currentRequestId = ++requestIdRef.current;

        setIsSubmitting(true);
        setStatus("idle");
        setErrorMessage("");

        const form = e.currentTarget;
        const formData = new FormData(form);

        const payload = {
            name: String(formData.get("name") ?? "").trim(),
            email: String(formData.get("email") ?? "").trim(),
            subject: String(formData.get("company") ?? "").trim(),
            message: String(formData.get("project") ?? "").trim(),
            companyWebsite: String(formData.get("companyWebsite") ?? "").trim(),
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await safeReadJson(res);

            // If another submit started after this one, ignore this response
            if (currentRequestId !== requestIdRef.current) return;

            // ✅ 429: explicit friendly rate-limit message
            if (res.status === 429) {
                setStatus("error");
                setErrorMessage(
                    (data && data.success === false ? data.error : null) ||
                    "Too many requests right now. Please wait a minute and try again."
                );
                return;
            }

            // ✅ Success: HTTP ok AND data.success === true
            if (res.ok && data?.success === true) {
                setStatus("success");
                form.reset();
                return;
            }

            // ✅ Safety: If server returned ok but response body isn't JSON, don't show a false failure
            // (Prevents “Something went wrong” when Network says 200)
            if (res.ok && !data) {
                setStatus("success");
                form.reset();
                return;
            }

            // ❌ Error: prefer server message, else fallback
            const message =
                (data && data.success === false ? data.error : null) ||
                (!res.ok
                    ? `Request failed (${res.status}). Please try again in a moment.`
                    : "Something went wrong. Please try again in a moment.");

            setStatus("error");
            setErrorMessage(message);
        } catch {
            // If another submit started after this one, ignore this error
            if (currentRequestId !== requestIdRef.current) return;

            setStatus("error");
            setErrorMessage("Something went wrong. Please try again in a moment.");
        } finally {
            if (currentRequestId === requestIdRef.current) {
                setIsSubmitting(false);
            }
        }
    };

    const field =
        "w-full rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 text-[15px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-white/30 focus:bg-white/[0.05] transition-[border-color,background-color] duration-200";
    const label = "eyebrow pl-1";

    return (
        <section id="contact" className="w-full py-24 sm:py-36 px-5 sm:px-8">
            <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
                {/* Left: intro + details */}
                <div className="flex flex-col">
                    <Reveal>
                        <p className="eyebrow mb-6 flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            Taking on new projects
                        </p>
                    </Reveal>
                    <SplitReveal
                        italicWords={2}
                        text="Let's build what's next."
                        className="display text-[48px] sm:text-[72px] lg:text-[88px] text-ink mb-8"
                    />
                    <Reveal delay={0.2}>
                        <p className="max-w-md text-[17px] leading-relaxed text-ink-muted mb-12">
                            A SaaS platform, an automation, or an engineering partner for the long run. Tell us what
                            you need and we&apos;ll reply within 24 hours.
                        </p>

                        <div className="flex flex-col border-t border-white/[0.07]">
                            <a
                                href="mailto:info@miraistack.co.za"
                                className="group flex items-center justify-between gap-4 border-b border-white/[0.07] py-5"
                            >
                                <span className="flex items-center gap-4">
                                    <Mail size={18} className="text-ink-muted" />
                                    <span className="text-[17px] text-ink">info@miraistack.co.za</span>
                                </span>
                                <ArrowRight size={18} className="text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                            </a>
                            <div className="flex items-center gap-4 border-b border-white/[0.07] py-5">
                                <MapPin size={18} className="text-ink-muted" />
                                <span className="text-[17px] text-ink">Durban, South Africa</span>
                            </div>
                            <a
                                href="https://github.com/miraistack"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between gap-4 border-b border-white/[0.07] py-5"
                            >
                                <span className="flex items-center gap-4">
                                    <Github size={18} className="text-ink-muted" />
                                    <span className="text-[17px] text-ink">github.com/miraistack</span>
                                </span>
                                <ArrowRight size={18} className="text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                            </a>
                        </div>
                    </Reveal>
                </div>

                {/* Right: form */}
                <Reveal delay={0.1}>
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5 rounded-[28px] border border-white/[0.07] bg-white/[0.03] p-6 sm:p-10"
                    >
                        <input
                            type="text"
                            name="companyWebsite"
                            className="hidden"
                            aria-hidden="true"
                            tabIndex={-1}
                            autoComplete="off"
                        />

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className={label}>Full name</label>
                                <input type="text" id="name" name="name" required placeholder="Kristan Kraak" className={field} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="company" className={label}>Company</label>
                                <input type="text" id="company" name="company" placeholder="Acme Corp" className={field} />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className={label}>Work email</label>
                            <input type="email" id="email" name="email" required placeholder="kristan@company.com" className={field} />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="project" className={label}>Project details</label>
                            <textarea
                                id="project"
                                name="project"
                                rows={5}
                                required
                                minLength={10}
                                placeholder="Your goals, timeline or tech stack..."
                                data-lenis-prevent
                                className={`${field} resize-none custom-scrollbar`}
                            />
                        </div>

                        <AnimatePresence initial={false}>
                            {status !== "idle" && (
                                <motion.div
                                    key={status}
                                    role="status"
                                    initial={{ opacity: 0, transform: "translateY(8px)" }}
                                    animate={{ opacity: 1, transform: "translateY(0px)" }}
                                    exit={{ opacity: 0, transform: "translateY(8px)", transition: { duration: 0.15, ease: EASE_OUT } }}
                                    transition={{ duration: 0.2, ease: EASE_OUT }}
                                    className={`rounded-2xl border p-4 ${
                                        status === "success"
                                            ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                                            : "border-red-400/20 bg-red-400/10 text-red-300"
                                    }`}
                                >
                                    <p className="text-sm leading-relaxed">
                                        {status === "success"
                                            ? "Message sent. We’ll get back to you shortly."
                                            : errorMessage}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-[15px] font-medium text-black hover:bg-white active:scale-[0.98] transition-[background-color,transform,opacity] duration-200 disabled:opacity-60"
                        >
                            {isSubmitting ? "Sending..." : "Send inquiry"}
                            {!isSubmitting && (
                                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                            )}
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
