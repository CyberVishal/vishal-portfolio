import { useEffect, lazy, Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import PageTransition from "@/components/PageTransition";
import SpaceBackground from "@/components/3d/SpaceBackground";
import Footer from "@/components/layout/Footer";

// Lazy load sections below the fold
const Skills = lazy(() => import("@/components/sections/Skills"));
const SoftSkills = lazy(() => import("@/components/sections/SoftSkills"));
const Projects = lazy(() => import("@/components/sections/Projects"));
const Experience = lazy(() => import("@/components/sections/Experience"));
const ReverseShellAnimation = lazy(() => import("@/components/ReverseShellAnimation"));
const Certifications = lazy(() => import("@/components/sections/Certifications"));
const Contact = lazy(() => import("@/components/sections/Contact"));

function LazySection({ children }: { children: React.ReactNode }) {
  return (
    <Suspense 
      fallback={
        <div className="h-64 w-full flex items-center justify-center opacity-50">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/50 font-mono">
      <SpaceBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <LazySection>
          <PageTransition>
            <Skills />
          </PageTransition>
        </LazySection>
        <LazySection>
          <PageTransition>
            <SoftSkills />
          </PageTransition>
        </LazySection>
        <LazySection>
          <PageTransition>
            <Projects />
          </PageTransition>
        </LazySection>
        <LazySection>
          <PageTransition>
            <Experience />
          </PageTransition>
        </LazySection>
        <LazySection>
          <PageTransition>
            <ReverseShellAnimation />
          </PageTransition>
        </LazySection>
        <LazySection>
          <PageTransition>
            <Certifications />
          </PageTransition>
        </LazySection>
        <LazySection>
          <PageTransition>
            <Contact />
          </PageTransition>
        </LazySection>
      </main>
      <Footer />
    </div>
  );
}
