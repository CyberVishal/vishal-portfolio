import { useState } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  status: string;
  description: string;
  tech: string[];
  index: number;
}

export function ProjectCard({
  title,
  category,
  status,
  description,
  tech,
  index,
}: ProjectCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isHovered) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0.5, y: 0.5 });
      }}
      style={{
        perspective: "1200px",
      }}
      className="group h-full"
    >
      <motion.div
        animate={{
          rotateX: isHovered ? (mousePosition.y - 0.5) * 10 : 0,
          rotateY: isHovered ? (mousePosition.x - 0.5) * -10 : 0,
          z: isHovered ? 50 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className="relative h-full"
      >
        {/* Card Background Glow */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.5 : 0.2,
            scale: isHovered ? 1.1 : 1,
          }}
          className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-lg blur-xl"
        />

        {/* Actual Card */}
        <div className="relative h-full border-2 border-primary/40 group-hover:border-primary/80 transition-all duration-300 p-6 bg-background/80 backdrop-blur-sm rounded-lg overflow-hidden">
          {/* Content */}
          <div className="relative z-20">
            <h3 className="text-xl md:text-2xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm font-mono text-muted-foreground mb-4">
              {description}
            </p>

            <div className="flex gap-2 flex-wrap mb-6">
              <span className="inline-block px-2 py-1 border border-secondary/50 text-xs uppercase font-mono text-secondary">
                {category}
              </span>
              <span className="inline-block px-2 py-1 bg-accent/20 border border-accent text-xs uppercase font-mono text-accent">
                {status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {tech.map((t) => (
                <motion.span
                  key={t}
                  whileHover={{ scale: 1.05 }}
                  className="inline-block px-2 py-1 border border-muted/50 text-xs font-mono text-muted-foreground hover:text-primary transition-colors cursor-default"
                >
                  {t}
                </motion.span>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0 0 20px #ff00ff" }}
              className="p-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300"
            >
              <Github className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Shimmer Effect */}
          <motion.div
            animate={{
              opacity: isHovered ? 1 : 0,
              x: isHovered ? (mousePosition.x * 100 - 50) : 0,
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 -skew-x-12"
            style={{ pointerEvents: "none" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
