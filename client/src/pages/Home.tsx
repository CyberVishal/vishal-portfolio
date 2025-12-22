import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import PageTransition from "@/components/PageTransition";
import Skills from "@/components/sections/Skills";
import SoftSkills from "@/components/sections/SoftSkills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import ReverseShellAnimation from "@/components/ReverseShellAnimation";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/50 font-mono">
      <Navbar />
      <main>
        <Hero />
        <PageTransition>
          <Skills />
        </PageTransition>
        <PageTransition>
          <SoftSkills />
        </PageTransition>
        <PageTransition>
          <Projects />
        </PageTransition>
        <PageTransition>
          <Experience />
        </PageTransition>
        <PageTransition>
          <ReverseShellAnimation />
        </PageTransition>
        <PageTransition>
          <Certifications />
        </PageTransition>
        <PageTransition>
          <Contact />
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}
