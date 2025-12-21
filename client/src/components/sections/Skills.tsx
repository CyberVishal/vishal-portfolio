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
                <category.icon
                  className="w-12 h-12 mb-6 transition-all duration-300"
                  style={{ color: category.color }}
                  strokeWidth={1.5}
                />
                <h3 className="text-xl font-serif font-bold mb-6 uppercase tracking-wider">{category.title}</h3>
                <div className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-secondary">▸</span>
                      <span className="text-sm text-muted-foreground font-mono">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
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
                whileHover={{ scale: 1.05 }}
                className="px-4 py-3 border border-secondary/50 text-center text-sm font-mono text-secondary hover:bg-secondary/10 transition-all duration-300"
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
