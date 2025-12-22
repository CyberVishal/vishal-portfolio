import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <div className="relative h-40 flex items-center justify-center overflow-hidden bg-background perspective">
      {/* Top gradient line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="absolute top-1/3 h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent"
      />

      {/* Bottom gradient line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1, ease: "easeInOut" }}
        className="absolute bottom-1/3 h-px w-full bg-gradient-to-r from-transparent via-secondary to-transparent"
      />

      {/* Center card with 3D effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotateY: -90 }}
        whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
        style={{ perspective: "1200px" }}
        className="relative z-10"
      >
        <motion.div
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="px-8 py-3 bg-gradient-to-b from-background to-background/90 border-2 border-primary/60 backdrop-blur-sm"
        >
          <motion.span
            animate={{ color: ["#ff00ff", "#00ffff", "#ff00ff"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-xs font-mono font-bold uppercase tracking-widest"
          >
            ▸ NEXT SECTION ▸
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Decorative side elements */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="absolute left-8 top-1/2 -translate-y-1/2 w-2 h-2 bg-secondary rounded-full"
      />
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 w-2 h-2 bg-secondary rounded-full"
      />
    </div>
  );
}
