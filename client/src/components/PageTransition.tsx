import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  delay?: number;
}

export default function PageTransition({ children, delay = 0 }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 90, y: 100 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        delay,
        duration: 0.8,
        ease: "easeOut",
        rotateX: { duration: 0.6 },
      }}
      style={{ perspective: "1200px" }}
    >
      {children}
    </motion.div>
  );
}
