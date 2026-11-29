import Link from "next/link";

const columns = [
    {
        title: "Studio",
        links: [
            { name: "Services", href: "/#services" },
            { name: "Work", href: "/#projects" },
            { name: "Process", href: "/#process" },
            { name: "About", href: "/#about" },
            { name: "Contact", href: "/#contact" },
        ],
    },
    {
        title: "More",
        links: [
            { name: "All projects", href: "/projects" },
            { name: "Privacy", href: "/privacy" },
            { name: "Terms", href: "/terms" },
            { name: "GitHub", href: "https://github.com/miraistack", external: true },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="w-full overflow-hidden border-t border-white/[0.06] px-5 sm:px-8 pt-20 sm:pt-28">
            <div className="mx-auto max-w-[1280px]">
                <div className="grid grid-cols-2 gap-12 md:grid-cols-[2fr_1fr_1fr]">
                    <div className="col-span-2 md:col-span-1">
                        <p className="display text-[32px] sm:text-[40px] text-ink max-w-sm mb-6">
                            <em>Engineering</em> what comes next.
                        </p>
                        <a
                            href="mailto:info@miraistack.co.za"
                            className="text-[15px] text-ink-muted hover:text-ink transition-colors"
                        >
                            info@miraistack.co.za
                        </a>
                        <p className="text-[15px] text-ink-faint mt-1">Durban, South Africa</p>
                    </div>

                    {columns.map((col) => (
                        <div key={col.title}>
                            <p className="eyebrow mb-6">{col.title}</p>
                            <ul className="flex flex-col gap-3">
                                {col.links.map((l) => (
                                    <li key={l.name}>
                                        <Link
                                            href={l.href}
                                            target={"external" in l ? "_blank" : undefined}
                                            rel={"external" in l ? "noreferrer" : undefined}
                                            className="text-[15px] text-ink-muted hover:text-ink transition-colors"
                                        >
                                            {l.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex flex-col gap-2 border-t border-white/[0.06] py-6 text-[13px] text-ink-faint sm:flex-row sm:justify-between">
                    <p>© {new Date().getFullYear()} Mirai Stack. All rights reserved.</p>
                </div>
            </div>

            {/* Oversized wordmark, cropped at the bottom edge */}
            <p
                aria-hidden
                className="display pointer-events-none select-none whitespace-nowrap text-center text-[18.5vw] leading-[0.75] text-white/[0.04] -mb-[3vw]"
            >
                Mirai Stack
            </p>
        </footer>
    );
}
