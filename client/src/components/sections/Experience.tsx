import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "SUPERVISOR",
    company: "Dev Industrial",
    location: "Barbil, Odisha",
    period: "May - July 2024",
    description: "Managed production operations and team coordination in industrial manufacturing environment.",
  },
  {
    id: 2,
    role: "JUNIOR SUPERVISOR",
    company: "Nipro Medical India",
    location: "Pune",
    period: "January - June 2023",
    description: "Production Engineer overseeing quality control and process optimization in medical device manufacturing.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-background relative">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="container px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // EMPLOYMENT HISTORY
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon mb-6">
            EXPERIENCE
          </h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative border-l-2 border-primary pl-6 py-6 hover:border-secondary transition-all duration-300"
            >
              <div className="absolute left-0 top-8 w-3 h-3 bg-primary group-hover:bg-secondary transition-all duration-300 -translate-x-1.5" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-1 group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-lg font-mono text-secondary font-bold">{exp.company}</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground">{exp.period}</span>
              </div>

              <div className="flex items-center gap-2 mb-3 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                <span className="font-mono">{exp.location}</span>
              </div>

              <p className="text-base text-muted-foreground font-mono leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
