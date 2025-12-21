import { motion } from "framer-motion";
import { Code2, Zap, BarChart3 } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "DIGITAL ARCHITECTURE",
    description: "Foundational code structures that scale. We build systems, not websites.",
    color: "#00ffff",
  },
  {
    icon: Zap,
    title: "3D VISUALIZATION",
    description: "Reality rendered in polygons. Interactive experiences that defy physics.",
    color: "#ff00ff",
  },
  {
    icon: BarChart3,
    title: "CYBERPUNK DESIGN",
    description: "Aesthetics forged in neon. Every pixel is a statement. Every interaction, a hack.",
    color: "#ffff00",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background relative overflow-hidden">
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
            // CAPABILITIES MATRIX
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon-primary mb-6">
            CORE SYSTEMS
          </h2>
          <p className="text-lg text-muted-foreground font-mono max-w-2xl">
            Three pillars of digital transformation. Each system optimized for maximum impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 border-2 border-muted/20 group-hover:border-primary/50 transition-all duration-300" />
              <div className="p-8 relative z-10 bg-background/50 backdrop-blur-sm">
                <service.icon
                  className="w-12 h-12 mb-6 transition-all duration-300"
                  style={{ color: service.color }}
                  strokeWidth={1.5}
                />
                <h3 className="text-xl font-serif font-bold mb-4 uppercase tracking-wider group-hover:neon transition-all">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
