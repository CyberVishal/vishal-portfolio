import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "PASSWORD CHECKER",
    category: "SECURITY TOOL",
    status: "COMPLETE",
    description: "Python tool to analyze password strength and suggest security improvements for enhanced protection.",
    tech: ["Python", "Security Analysis"],
  },
  {
    id: 2,
    title: "PORT SCANNER",
    category: "NETWORK UTILITY",
    status: "COMPLETE",
    description: "Python utility to scan target IPs for open ports and identify active services on network.",
    tech: ["Python", "Networking", "Cybersecurity"],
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

        {/* Projects */}
        <div className="space-y-6 mb-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative border-l-2 border-primary pl-6 py-6 cursor-pointer hover:border-secondary transition-all duration-300"
            >
              <div className="absolute left-0 top-8 w-3 h-3 bg-primary group-hover:bg-secondary transition-all duration-300 -translate-x-1.5" />

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex gap-3 flex-wrap mb-4">
                    <span className="inline-block px-3 py-1 border border-secondary/50 text-xs uppercase font-mono text-secondary">
                      {project.category}
                    </span>
                    <span className="inline-block px-3 py-1 bg-accent/20 border border-accent text-xs uppercase font-mono text-accent">
                      {project.status}
                    </span>
                    {project.tech.map((t) => (
                      <span key={t} className="inline-block px-3 py-1 border border-muted/50 text-xs font-mono text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="flex-shrink-0 p-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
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
                whileHover={{ scale: 1.02 }}
                className="px-6 py-4 border border-secondary/50 text-sm font-mono text-secondary hover:bg-secondary/10 transition-all duration-300"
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
