export type ProjectCategory = 'saas' | 'website';

export interface Project {
    name: string;
    slug: string;
    category: ProjectCategory;
    href?: string;
    type: string;
    description: string;
    stack: string[];
    color: string;
    year: string;
    status: 'Live' | 'In Development' | 'Coming Soon';
    /** Homepage screenshot (1440 wide, up to 2700 tall) in /public/work */
    image?: string;
}

export const projects: Project[] = [
    {
        name: "FitSocial Waitlist",
        slug: "fitsocial-waitlist",
        image: "/work/fitsocial-waitlist.jpg",
        category: "website",
        href: "https://www.fitsocial.co.za/",
        type: "Beta Waitlist Landing Page",
        description: "A premium, Next.js-powered beta waitlist for FitSocial, a pre-launch fitness social platform by MiraiStack. Features a hybrid dual-API architecture using Web3Forms for data collection and Resend for automated transactional emails.",
        stack: ["Next.js", "Tailwind CSS", "Web3Forms", "Resend"],
        color: "bg-indigo-500/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "Perspective Visuals",
        slug: "perspective-visuals",
        image: "/work/perspective-visuals.jpg",
        category: "website",
        href: "https://www.perspectivevisuals.co.za/",
        type: "Media Studio",
        description: "A photography and cinematography media studio, dedicated to capturing life's most precious moments with cinematic artistry and meticulous craft. From intimate weddings and portraits, corporate events, outdoor festivals, and brand launches.",
        stack: ["Next.js", "Tailwind CSS"],
        color: "bg-neutral-500/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "Sithelo NPO",
        slug: "sithelo-npo",
        image: "/work/sithelo-npo.jpg",
        category: "website",
        href: "https://www.sithelonpo.co.za/",
        type: "Non-Profit Organization",
        description: "Official website and donation platform for SITHELO NPO (Sivusa Ithemba Lembokodo), dedicated to empowering women, youth, and children in Durban, South Africa.",
        stack: ["React", "Node.js"],
        color: "bg-emerald-500/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "OrbitOS",
        slug: "orbitos",
        image: "/work/orbitos.jpg",
        category: "saas",
        href: "https://www.orbit-os.co.za/",
        type: "Workspace & Ops Console",
        description: "OrbitOS is a Next.js 15 + Firebase SaaS — a workspace/ops console for small digital studios and agencies, priced in rand and sold to South African teams.",
        stack: ["Next.js 15", "Firebase", "TypeScript", "Tailwind CSS"],
        color: "bg-brand-cyan/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "The Giggling Cult",
        slug: "the-giggling-cult",
        image: "/work/the-giggling-cult.jpg",
        category: "website",
        href: "https://www.thegigglingcult.co.za/",
        type: "Comedy Events & Media Platform",
        description: "South Africa's home of stand-up comedy: a live show calendar, comedian profiles and comedy news, covering Gauteng, the Western Cape, KwaZulu-Natal and the Eastern Cape.",
        stack: ["Next.js", "Tailwind CSS"],
        color: "bg-amber-500/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "FitSocial",
        slug: "fitsocial",
        category: "saas",
        type: "Community-Driven Fitness Platform",
        description: "A community-driven digital fitness engagement platform that connects users through shared wellness journeys and gamified challenges.",
        stack: ["React Native", "Node.js", "PostgreSQL"],
        color: "bg-indigo-500/20",
        year: "2025",
        status: "In Development",
    },
    {
        name: "Agora",
        slug: "agora",
        category: "saas",
        type: "Digital Publishing Platform",
        description: "A modern publishing ecosystem enabling writers to create, distribute, and manage long-form content without algorithm-driven feeds.",
        stack: ["Next.js", "Firebase", "Stripe", "Framer Motion"],
        color: "bg-brand-navy/30",
        year: "2025",
        status: "In Development",
    },
    {
        name: "KenganStudy",
        slug: "kenganstudy",
        category: "saas",
        type: "AI-Enhanced Learning Ecosystem",
        description: "An AI-enhanced learning ecosystem built for scale, delivering personalized education experiences and intelligent content delivery.",
        stack: ["Python", "TensorFlow", "React"],
        color: "bg-blue-600/20",
        year: "2025",
        status: "In Development",
    },
    {
        name: "Prosoche",
        slug: "prosoche",
        category: "saas",
        type: "Reflective Intelligence Platform",
        description: "A structured journaling and reflection platform designed to transform daily thoughts into actionable insights through guided prompts and pattern analysis.",
        stack: ["React", "Node.js", "PostgreSQL", "AWS"],
        color: "bg-brand-blue/20",
        year: "2025",
        status: "In Development",
    },
    {
        name: "KenganSocial",
        slug: "kengansocial",
        category: "saas",
        type: "SaaS Social Media Management",
        description: "A centralized SaaS automation platform for social media management, streamlining content scheduling and analytics.",
        stack: ["Next.js", "GraphQL", "MongoDB"],
        color: "bg-orange-500/20",
        year: "2025",
        status: "In Development",
    },
    {
        name: "The Connect",
        slug: "the-connect",
        category: "website",
        type: "Multi-Vendor Marketplace Platform",
        description: "A scalable marketplace infrastructure that enables businesses to create digital storefronts, manage inventory, and sell products through a unified commerce platform.",
        stack: ["TypeScript", "Docker", "PostgreSQL", "Vercel"],
        color: "bg-brand-cyan/10",
        year: "2025",
        status: "In Development",
    },
    {
        name: "Stitches",
        slug: "stitches",
        category: "website",
        type: "Global Fashion Commerce Platform",
        description: "A fashion-focused e-commerce marketplace connecting international clothing suppliers with local customers through a streamlined digital retail experience.",
        stack: ["Next.js", "Shopify", "Tailwind", "PostgreSQL"],
        color: "bg-purple-500/20",
        year: "2025",
        status: "In Development",
    },
    {
        name: "NightSwitch",
        slug: "nightswitch",
        image: "/work/nightswitch.jpg",
        category: "website",
        href: "https://night-switch.vercel.app/",
        type: "Automated Lead-Capture Tool",
        description: "NightSwitch is an automated lead-capture tool that catches, qualifies, and books after-hours enquiries while you sleep.",
        stack: ["React", "TypeScript", "Tailwind CSS"],
        color: "bg-brand-blue/20",
        year: "2024",
        status: "Live",
    },
    {
        name: "Luma Atelier",
        slug: "luma-atelier",
        image: "/work/luma-atelier.jpg",
        category: "website",
        href: "https://luma-atelier.vercel.app/",
        type: "Soft Luxury Wellness Studio",
        description: "A soft luxury wellness studio with integrated treatment booking and memberships.",
        stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
        color: "bg-rose-500/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "Ember No. 18",
        slug: "ember-no-18",
        image: "/work/ember-no-18.jpg",
        category: "website",
        href: "https://ember-number18.vercel.app/",
        type: "Open-fire Restaurant",
        description: "An open-fire restaurant in Umhlanga specializing in fire-led dining, private events, and direct collections.",
        stack: ["Next.js", "Tailwind CSS", "Sanity"],
        color: "bg-orange-600/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "BoltWork",
        slug: "boltwork",
        image: "/work/boltwork.jpg",
        category: "website",
        href: "https://bolt-works.vercel.app/",
        type: "Field-Service Platform",
        description: "Durban-based field-service platform providing emergency electrical, plumbing, and solar repairs with instant estimates, dispatch tracking, and clear, upfront pricing.",
        stack: ["React", "Node.js", "PostgreSQL"],
        color: "bg-yellow-500/20",
        year: "2025",
        status: "Live",
    },
    {
        name: "Kanso House",
        slug: "kanso-house",
        image: "/work/kanso-house.jpg",
        category: "website",
        href: "https://kanso-house.vercel.app/",
        type: "Premium Furniture eCommerce",
        description: "Kanso House provides minimalist, premium furniture alongside expert room styling and white-glove delivery across South Africa.",
        stack: ["Next.js", "Shopify", "Tailwind CSS"],
        color: "bg-neutral-500/20",
        year: "2025",
        status: "Live",
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
    return projects.filter((p) => p.category === category);
}

export const categoryLabels: Record<ProjectCategory, string> = {
    saas: "SaaS Platform",
    website: "Website Portfolio",
};
