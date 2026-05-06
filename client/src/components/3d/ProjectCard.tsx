import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  status: string;
  description: string;
  tech: string[];
  index: number;
  githubUrl?: string;
  demoUrl?: string;
}

export function ProjectCard({
  title,
  category,
  status,
  description,
  tech,
  index,
  githubUrl,
  demoUrl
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
            opacity: isHovered ? 0.6 : 0.1,
            scale: isHovered ? 1.05 : 1,
          }}
          className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-xl blur-xl transition-all duration-500"
        />

        {/* Actual Card */}
        <motion.div 
          animate={{
            y: isHovered ? -10 : 0,
            scale: isHovered ? 1.02 : 1,
            boxShadow: isHovered 
              ? `0 0 25px rgba(0,255,255,0.4), inset 0 0 15px rgba(255,0,255,0.2)` 
              : `0 0 0px rgba(0,0,0,0), inset 0 0 0px rgba(0,0,0,0)`,
            borderColor: isHovered ? "rgba(0, 255, 255, 0.8)" : "rgba(255, 255, 255, 0.05)",
          }}
          transition={{ duration: 0.3 }}
          className="relative h-full border p-8 bg-[#0a0a12]/90 backdrop-blur-xl rounded-xl overflow-hidden"
        >
          {/* Optional Corner Neon Accents */}
          {isHovered && (
            <>
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/80 drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-secondary/80 drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]" />
            </>
          )}

          {/* Content */}
          <div className="relative z-20">
            <h3 className="text-xl md:text-2xl font-serif font-bold mb-2 group-hover:text-primary transition-colors drop-shadow-md">
              {title}
            </h3>
            <p className="text-sm font-mono text-muted-foreground mb-4">
              {description}
            </p>

            <div className="flex gap-2 flex-wrap mb-6">
              <span className="inline-block px-2 py-1 border border-secondary/50 text-xs uppercase font-mono text-secondary drop-shadow-[0_0_5px_rgba(0,255,255,0.3)]">
                {category}
              </span>
              <span className="inline-block px-2 py-1 bg-accent/20 border border-accent text-xs uppercase font-mono text-accent drop-shadow-[0_0_5px_rgba(255,0,0,0.3)]">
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

            <div className="flex gap-4">
              {githubUrl && (
                <motion.a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,0,255,0.6)" }}
                  className="flex items-center gap-2 px-4 py-2 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300 font-mono text-sm uppercase"
                >
                  <Github className="w-4 h-4" /> Code
                </motion.a>
              )}
              {demoUrl && (
                <motion.a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,255,255,0.6)" }}
                  className="flex items-center gap-2 px-4 py-2 border-2 border-secondary text-secondary hover:bg-secondary hover:text-background transition-all duration-300 font-mono text-sm uppercase"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </motion.a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
