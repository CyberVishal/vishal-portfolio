import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/minimalist_interior_design_hero_background.png";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src={heroImage}
          alt="Minimalist Interior"
          className="w-full h-full object-cover scale-105 animate-in fade-in duration-1000"
        />
      </div>

      {/* Content */}
      <div className="container relative z-20 px-6 md:px-12 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block mb-4 text-sm md:text-base font-medium tracking-[0.2em] uppercase text-primary">
            Architecture & Interior Design
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight mb-6">
            Designing Calm <br className="hidden md:block" /> in Chaos
          </h1>
          <p className="max-w-xl mx-auto text-lg md:text-xl text-white/80 font-light mb-10 leading-relaxed">
            We create spaces that breathe. Minimalist aesthetics meets functional luxury for the modern soul.
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#work" className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors">
          <span className="text-xs uppercase tracking-widest">Explore</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
