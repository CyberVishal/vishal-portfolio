import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Network, Database } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "LANGUAGES & TOOLS",
    skills: ["Python", "Linux", "Kali Linux", "Bash", "Git"],
    color: "#00ffff",
  },
  {
    icon: Network,
    title: "CYBERSECURITY",
    skills: ["Ethical Hacking", "Network Security", "Port Scanning", "Penetration Testing", "Password Analysis"],
    color: "#ff00ff",
  },
  {
    icon: Database,
    title: "DATABASES & CLOUD",
    skills: ["MySQL", "Cloud Computing", "Database Management", "SQL"],
    color: "#00ff88",
  },
];

const softSkills = ["Communication", "Teamwork", "Adaptability", "Leadership", "Problem Solving"];

interface SkillCardProps {
  icon: React.ElementType;
  title: string;
  skills: string[];
  color: string;
  index: number;
}

function SkillCard({ icon: Icon, title, skills, color, index }: SkillCardProps) {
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
      initial={{ opacity: 0, y: 20, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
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
          rotateX: isHovered ? (mousePosition.y - 0.5) * 15 : 0,
          rotateY: isHovered ? (mousePosition.x - 0.5) * -15 : 0,
          z: isHovered ? 60 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className="relative h-full"
      >
        {/* Glow Background */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.6 : 0.2,
            scale: isHovered ? 1.15 : 1,
          }}
          className="absolute inset-0 rounded-lg blur-xl"
          style={{ backgroundColor: color }}
        />

        {/* Main Card */}
        <div className="relative h-full border-2 border-muted/20 group-hover:border-primary/80 transition-all duration-300 p-8 bg-background/80 backdrop-blur-sm rounded-lg overflow-hidden">
          {/* Icon */}
          <motion.div
            animate={{
              scale: isHovered ? 1.2 : 1,
              rotateZ: isHovered ? 10 : 0,
            }}
            className="mb-6"
          >
            <Icon
              className="w-12 h-12 transition-all duration-300"
              style={{ color: color as string }}
              strokeWidth={1.5}
            />
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-serif font-bold mb-6 uppercase tracking-wider group-hover:text-primary transition-colors">
            {title}
          </h3>

          {/* Skills List */}
          <div className="space-y-3">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + i * 0.05 }}
                className="flex items-center gap-3 group/skill"
              >
                <motion.span
                  animate={{
                    color: isHovered ? color : "#00ffff",
                    scale: isHovered ? 1.2 : 1,
                  }}
                  className="text-lg group-hover/skill:scale-125 transition-transform"
                >
                  ▸
                </motion.span>
                <span
                  className="text-sm text-muted-foreground font-mono group-hover/skill:text-primary transition-colors"
                  style={{
                    color: isHovered ? color : "inherit",
                  }}
                >
                  {skill}
                </span>
              </motion.div>
            ))}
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

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full filter blur-3xl opacity-20" />

      <div className="container px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // TECHNICAL ARSENAL
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon-primary mb-6">
            CORE COMPETENCIES
          </h2>
          <p className="text-lg text-muted-foreground font-mono max-w-2xl">
            Specialized in cybersecurity, ethical hacking, and software development with proven expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
              index={index}
            />
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card/30 border-2 border-muted/30 p-8 backdrop-blur-sm"
        >
          <h3 className="text-2xl font-serif font-bold mb-6 uppercase tracking-wider">SOFT SKILLS</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 20px #00ffff",
                  backgroundColor: "rgba(0, 255, 255, 0.1)",
                }}
                className="px-4 py-3 border border-secondary/50 text-center text-sm font-mono text-secondary hover:bg-secondary/10 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
