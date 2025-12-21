import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import MiniGame from "@/components/MiniGame";

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/50 font-mono">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <MiniGame />
        <Projects />
        <Experience />
        <MiniGame />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
