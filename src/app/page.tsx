import { SpecModeProvider } from "@/components/motion/SpecModeProvider";
import { CaliperCursor } from "@/components/motion/CaliperCursor";
import { QaAmbientField } from "@/components/motion/QaAmbientField";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { TechStack } from "@/components/sections/TechStack";
import { Environments } from "@/components/sections/Environments";
import { Projects } from "@/components/sections/Projects";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <SpecModeProvider>
      <div className="relative min-h-screen bg-[#0E1015] text-[#ECEEF2]">
        <QaAmbientField />
        <CaliperCursor />
        <div className="relative z-10 min-h-screen">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Experience />
            <Expertise />
            <TechStack />
            <Environments />
            <Projects />
          </main>
          <Footer />
        </div>
      </div>
    </SpecModeProvider>
  );
}