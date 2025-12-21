import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
}

interface ArcSegment {
  id: number;
  angle: number;
  size: number;
  clicked: boolean;
}

export default function MiniGame() {
  const [score, setScore] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [arcSegments, setArcSegments] = useState<ArcSegment[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);
  const gameTimeRef = useRef(0);
  const particleIdRef = useRef(0);

  useEffect(() => {
    // Initialize arc segments
    const segments: ArcSegment[] = [];
    for (let i = 0; i < 8; i++) {
      segments.push({
        id: i,
        angle: (i * 360) / 8,
        size: 45,
        clicked: false,
      });
    }
    setArcSegments(segments);

    // Game loop
    const interval = setInterval(() => {
      gameTimeRef.current++;

      // Randomly activate segments
      if (Math.random() < 0.15) {
        const randomIndex = Math.floor(Math.random() * segments.length);
        segments[randomIndex].clicked = false;
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleArcClick = (segmentId: number, event: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Add particle effect
    const newParticle: Particle = {
      id: particleIdRef.current++,
      x,
      y,
    };
    setParticles((prev) => [...prev, newParticle]);

    // Remove particle after animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
    }, 600);

    setScore((prev) => prev + 10);
  };

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="container px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 font-mono text-xs uppercase tracking-widest text-secondary">
            // BREAK TIME
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon-primary mb-4">
            CLICK THE ARC
          </h2>
          <p className="text-lg text-muted-foreground font-mono mb-12">
            Click the glowing segments to score points. Current Score: <span className="text-accent font-bold">{score}</span>
          </p>
        </motion.div>

        {/* Game Canvas */}
        <div
          ref={canvasRef}
          className="relative w-full max-w-2xl h-96 mx-auto bg-gradient-to-br from-background to-background/80 border-2 border-primary/30 rounded-none overflow-hidden"
        >
          {/* Center Circle Arc */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 400 400">
              {/* Main Circle Arc */}
              <circle
                cx="200"
                cy="200"
                r="100"
                fill="none"
                stroke="url(#arcGradient)"
                strokeWidth="15"
                opacity="0.6"
                strokeDasharray="471 471"
                strokeDashoffset="0"
              />
              <defs>
                <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00ffff" />
                  <stop offset="50%" stopColor="#ff00ff" />
                  <stop offset="100%" stopColor="#00ff88" />
                </linearGradient>
              </defs>

              {/* Interactive Segments */}
              {arcSegments.map((segment) => {
                const radius = 100;
                const angle = (segment.angle * Math.PI) / 180;
                const x = 200 + radius * Math.cos(angle);
                const y = 200 + radius * Math.sin(angle);

                return (
                  <g key={segment.id}>
                    <circle
                      cx={x}
                      cy={y}
                      r={segment.size}
                      fill="none"
                      stroke="#ff00ff"
                      strokeWidth="2"
                      opacity="0.3"
                      className="transition-all"
                    />
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={segment.size}
                      fill="#ff00ff"
                      opacity={0}
                      whileHover={{
                        opacity: 0.4,
                        r: segment.size + 5,
                      }}
                      className="cursor-pointer"
                      onClick={(e) => handleArcClick(segment.id, e as any)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Particles */}
          <AnimatePresence>
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ x: particle.x, y: particle.y, opacity: 1, scale: 1 }}
                animate={{
                  x: particle.x + (Math.random() - 0.5) * 100,
                  y: particle.y - 100,
                  opacity: 0,
                  scale: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute w-4 h-4 pointer-events-none"
              >
                <div className="w-full h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-sm" />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Instructions */}
          <div className="absolute bottom-6 left-0 right-0 text-xs font-mono text-muted-foreground">
            HOVER & CLICK ON SEGMENTS TO SCORE
          </div>
        </div>

        {/* Game Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 flex justify-center gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-serif font-bold text-primary mb-2">{score}</div>
            <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              SCORE
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-serif font-bold text-secondary mb-2">∞</div>
            <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              TIME
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 text-sm font-mono text-muted-foreground max-w-md mx-auto"
        >
          A little break between sections. Think of it as a moment to refresh before diving into the next part of my portfolio.
        </motion.p>
      </div>
    </section>
  );
}
