import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PillButtonProps {
    href: string;
    children: React.ReactNode;
    variant?: "solid" | "ghost";
    className?: string;
    arrow?: boolean;
}

// Pill CTA. The arrow slides through on hover: the old one exits right while
// a new one enters from the left.
export default function PillButton({ href, children, variant = "solid", className = "", arrow = true }: PillButtonProps) {
    const base =
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97]";
    const styles =
        variant === "solid"
            ? "bg-ink text-black hover:bg-white"
            : "border border-white/15 bg-white/[0.04] text-ink hover:border-white/30 hover:bg-white/[0.08]";

    return (
        <Link href={href} className={`${base} ${styles} ${className}`}>
            {children}
            {arrow && (
                <span className="relative inline-flex h-4 w-4 overflow-hidden">
                    <ArrowRight
                        size={16}
                        className="absolute inset-0 transition-transform duration-300 ease-out group-hover:translate-x-full"
                    />
                    <ArrowRight
                        size={16}
                        className="absolute inset-0 -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0"
                    />
                </span>
            )}
        </Link>
    );
}
