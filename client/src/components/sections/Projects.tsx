import { motion } from "framer-motion";
import { ProjectCard } from "@/components/3d/ProjectCard";

const projects = [
  {
    id: 1,
    title: "MCP ETHICS",
    category: "AI ETHICAL HACKING",
    status: "DEPLOYED",
    description: "Built and deployed an AI-powered ethical hacking control panel featuring a real-time command console, session-based architecture, and plugin extensibility.",
    tech: ["Node.js", "Express", "SQLite", "Render"],
    githubUrl: "https://github.com/CyberVishal/mcp-ethics",
    demoUrl: "https://mcp-ethics.onrender.com"
  },
  {
    id: 2,
    title: "MY PORTFOLIO",
    category: "FUTURISTIC WEB",
    status: "DEPLOYED",
    description: "Designed and developed a cinematic next-generation cybersecurity portfolio with immersive space-tech visuals, interactive animations, and modern web performance optimization.",
    tech: ["React", "Three.js", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/CyberVishal/my-portfolio",
    demoUrl: "https://my-portfolio-five-sepia-68.vercel.app/"
  },
];

const coursework = [
  "Python Programming",
  "Database Management Systems (SQL)",
  "Network Security",
  "Ethical Hacking",
  "IoT Fundamentals",
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-background relative">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="container px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // PROJECT REGISTRY
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon mb-6">
            DEPLOYED SYSTEMS
          </h2>
        </motion.div>

        {/* 3D Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              category={project.category}
              status={project.status}
              description={project.description}
              tech={project.tech}
              index={index}
              githubUrl={project.githubUrl}
              demoUrl={project.demoUrl}
            />
          ))}
        </div>

        {/* Coursework */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card/30 border-2 border-muted/30 p-8 backdrop-blur-sm"
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // ACADEMIC COURSEWORK
          </div>
          <h3 className="text-2xl font-serif font-bold mb-6 uppercase tracking-wider">RELEVANT EDUCATION</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coursework.map((course, index) => (
              <motion.div
                key={index}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px #ff00ff",
                  borderColor: "rgba(255, 0, 255, 0.8)",
                }}
                className="px-6 py-4 border border-secondary/50 text-sm font-mono text-secondary hover:bg-secondary/10 transition-all duration-300 cursor-default"
              >
                ▸ {course}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
