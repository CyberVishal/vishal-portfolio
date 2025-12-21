import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "NEURAL NEXUS",
    category: "3D INTERFACE",
    status: "ACTIVE",
    description: "Neural network visualizer with real-time data streaming",
  },
  {
    id: 2,
    title: "QUANTUM VAULT",
    category: "SECURITY SYSTEM",
    status: "DEPLOYED",
    description: "Encrypted asset management interface with biometric auth",
  },
  {
    id: 3,
    title: "MATRIX FLOW",
    category: "DATA VISUALIZATION",
    status: "ACTIVE",
    description: "Real-time analytics dashboard with immersive 3D rendering",
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 bg-background relative">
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
            OPERATIONAL SYSTEMS
          </h2>
        </motion.div>

        <div className="space-y-6">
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
                  <p className="text-sm font-mono text-muted-foreground mb-2">
                    {project.description}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="inline-block px-3 py-1 border border-secondary/50 text-xs uppercase font-mono text-secondary">
                      {project.category}
                    </span>
                    <span className="inline-block px-3 py-1 bg-accent/20 border border-accent text-xs uppercase font-mono text-accent">
                      {project.status}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0 p-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
