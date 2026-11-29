"use client";

import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import PillButton from "./Button";

export default function CTA() {
    return (
        <section className="w-full px-5 sm:px-8 py-10 sm:py-16">
            <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] border border-white/[0.07] bg-white/[0.03] px-6 py-24 sm:py-32 text-center">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-[-40%] mx-auto h-[500px] w-[900px] max-w-full rounded-full blur-[120px]"
                    style={{ background: "radial-gradient(closest-side, rgba(127,227,232,0.18), rgba(143,184,255,0.08), transparent)" }}
                />
                <div className="relative">
                    <SplitReveal
                        italicWords={2}
                        text="Have an idea worth building?"
                        className="display mx-auto max-w-4xl text-[48px] sm:text-[80px] lg:text-[104px] text-ink mb-8"
                    />
                    <Reveal delay={0.3}>
                        <p className="mx-auto max-w-xl text-[17px] sm:text-[19px] text-ink-muted mb-10">
                            Let&apos;s design and engineer the platform that brings it to life.
                        </p>
                        <PillButton href="/#contact">Start a project</PillButton>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
