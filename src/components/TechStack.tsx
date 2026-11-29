const technologies = [
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "Docker",
    "Vercel",
    "AWS",
];

export default function TechStack() {
    return (
        <section className="w-full border-y border-white/[0.06] py-10 sm:py-12">
            <p className="eyebrow text-center mb-8">Built on modern infrastructure</p>
            <div className="fade-x overflow-hidden">
                <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
                    {[0, 1].map((copy) => (
                        <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                            {technologies.map((tech) => (
                                <li
                                    key={tech}
                                    className="display px-8 sm:px-12 text-[28px] sm:text-[36px] text-ink-faint hover:text-ink transition-colors duration-300"
                                >
                                    {tech}
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    );
}
