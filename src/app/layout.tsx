import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

// Self-hosted: Turbopack can't fetch Newsreader's variable files from Google
// (their URLs carry a query string), which fails the Vercel build.
const newsreader = localFont({
    variable: "--font-newsreader",
    display: "swap",
    src: [
        { path: "./fonts/Newsreader-Variable.woff2", weight: "200 800", style: "normal" },
        { path: "./fonts/Newsreader-Italic-Variable.woff2", weight: "200 800", style: "italic" },
    ],
});

const robotoMono = Roboto_Mono({
    variable: "--font-roboto-mono",
    subsets: ["latin"],
    weight: ["400", "500"],
});

export const metadata: Metadata = {
    title: {
        default: "Mirai Stack — Software Engineering & Architecture Studio",
        template: "%s | Mirai Stack",
    },
    description: "We engineer scalable websites, platforms, and automation systems—built with clean architecture, modern UI, and production-grade delivery.",
    metadataBase: new URL("https://miraistack.co.za"),
    openGraph: {
        title: "Mirai Stack — Software Engineering & Architecture Studio",
        description: "We engineer scalable websites, platforms, and automation systems—built with clean architecture, modern UI, and production-grade delivery.",
        url: "https://miraistack.co.za",
        siteName: "Mirai Stack",
        images: [
            {
                url: "/og.png",
                width: 1200,
                height: 630,
                alt: "Mirai Stack",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mirai Stack — Software Engineering & Architecture Studio",
        description: "We engineer scalable websites, platforms, and automation systems—built with clean architecture, modern UI, and production-grade delivery.",
        images: ["/og.png"],
    },
};

const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mirai Stack",
    url: "https://miraistack.co.za",
    logo: "https://miraistack.co.za/bimi-logo.svg",
    description:
        "Software Engineering & Architecture Studio building scalable websites, platforms, and automation systems.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} ${newsreader.variable} ${robotoMono.variable} antialiased`}
            >
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
                <MotionProvider>
                    <SmoothScroll />
                    <Navbar />
                    {children}
                    <Footer />
                </MotionProvider>
            </body>
        </html>
    );
}
