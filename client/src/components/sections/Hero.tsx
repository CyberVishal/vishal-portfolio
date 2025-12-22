import { useEffect, useRef, useState, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import { CyberpunkEarth } from "@/components/3d/CyberpunkEarth";
import * as THREE from "three";

function RotatingObject() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[1, 4]} position={[-2, 0, 0]}>
      <MeshDistortMaterial
        color="#00ffff"
        emissive="#00ffff"
        emissiveIntensity={0.5}
        distort={0.5}
        speed={2}
      />
    </Icosahedron>
  );
}

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "VISHAL TIWARI";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center grid-bg pt-20">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-primary/20 via-background to-background" />}>
          <Canvas camera={{ position: [0, 0, 3.5] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
            <pointLight position={[-10, -10, 10]} intensity={0.8} color="#ff00ff" />
            <pointLight position={[0, 5, 5]} intensity={0.6} color="#00ff88" />
            
            {/* Rotating Objects */}
            <RotatingObject />
            <group position={[2, 0, 0]}>
              <CyberpunkEarth />
            </group>
            
            <OrbitControls autoRotate autoRotateSpeed={2} enableZoom={false} />
          </Canvas>
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-20 px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="mb-6 inline-block border border-secondary/50 px-4 py-2 text-xs font-bold tracking-widest uppercase">
            <span className="text-accent">///</span> CYBERSECURITY ENGINEER
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-black mb-6 tracking-widest neon-primary">
            {displayText}
            <span className="animate-pulse">_</span>
          </h1>

          <p className="text-lg md:text-2xl text-secondary font-bold mb-2 font-mono">
            FINAL-YEAR B.TECH CSE (IoT & CYBER SECURITY)
          </p>

          <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground mb-12 font-mono leading-relaxed">
            Passionate about ethical hacking, network security, and building tools to safeguard digital systems.
            <br className="hidden md:block" />
            CV Raman Global University, Bhubaneswar
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center mb-8">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px #ff00ff" }}
              className="px-8 py-4 border-2 border-primary font-bold text-primary uppercase tracking-widest hover:bg-primary hover:text-background transition-all duration-300 font-mono"
            >
              VIEW WORK
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px #00ffff" }}
              className="px-8 py-4 border-2 border-secondary font-bold text-secondary uppercase tracking-widest hover:bg-secondary hover:text-background transition-all duration-300 font-mono flex items-center justify-center gap-2"
            >
              GET IN TOUCH <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex justify-center gap-6"
          >
            <a
              href="https://github.com/CyberVishal"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/vishal-tiwari-40b9491b0"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-background transition-all duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:vishalsandilya04@gmail.com"
              className="p-3 border-2 border-accent text-accent hover:bg-accent hover:text-background transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Terminal-style footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground border border-muted px-4 py-2"
        >
          $ whoami && ./check_skills.sh
        </motion.div>
      </div>
    </section>
  );
}
