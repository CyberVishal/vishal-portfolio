import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <div className="relative h-32 flex items-center justify-center overflow-hidden bg-background">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="absolute h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 px-6 py-2 bg-background border border-primary/50"
      >
        <span className="text-xs font-mono text-primary uppercase tracking-widest">
          → NEXT SECTION →
        </span>
      </motion.div>
    </div>
  );
}
