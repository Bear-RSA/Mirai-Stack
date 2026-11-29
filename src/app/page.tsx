import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Showcase from "@/components/Showcase";
import Services from "@/components/Services";
import AlwaysOn from "@/components/AlwaysOn";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import About from "@/components/About";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="flex min-h-screen w-full flex-col items-center">
            <Hero />
            <TechStack />
            <Showcase />
            <Services />
            <AlwaysOn />
            <Projects />
            <Process />
            <About />
            <Team />
            <CTA />
            <Contact />
        </main>
    );
}
