import { motion } from "framer-motion";
import { Suspense } from "react";
import SoftSkillAnimation from "@/components/3d/SoftSkillAnimation";

const softSkills = [
  {
    name: "Communication",
    type: "communication" as const,
    description: "Clear expression and active listening",
  },
  {
    name: "Teamwork",
    type: "teamwork" as const,
    description: "Collaborative problem solving",
  },
  {
    name: "Adaptability",
    type: "adaptability" as const,
    description: "Flexible and responsive approach",
  },
  {
    name: "Leadership",
    type: "leadership" as const,
    description: "Guiding teams towards goals",
  },
  {
    name: "Problem Solving",
    type: "problem" as const,
    description: "Analytical thinking and solutions",
  },
];

export default function SoftSkills() {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
      </div>

      <div className="container px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-serif font-bold uppercase tracking-wider mb-2">
            SOFT SKILLS
          </h3>
          <p className="text-muted-foreground font-mono text-sm">
            Professional competencies beyond technical expertise
          </p>
        </motion.div>

        <div className="space-y-12">
          {softSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, rotateX: 90 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                delay: index * 0.1,
                duration: 0.8,
                ease: "easeOut",
              }}
              style={{ perspective: "1200px" }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              {/* 3D Animation */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-card/40 to-background border-2 border-muted/20 p-4 rounded-lg overflow-hidden h-60 hover:border-primary/40 transition-all duration-300"
              >
                <Suspense
                  fallback={
                    <div className="w-full h-full bg-gradient-to-b from-primary/20 to-background flex items-center justify-center">
                      <div className="text-xs text-muted-foreground">Loading 3D...</div>
                    </div>
                  }
                >
                  <SoftSkillAnimation type={skill.type} />
                </Suspense>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.2, duration: 0.6 }}
              >
                <h4 className="text-3xl font-serif font-black uppercase tracking-wider mb-4 neon-primary">
                  {skill.name}
                </h4>
                <p className="text-lg text-muted-foreground font-mono mb-6 leading-relaxed">
                  {skill.description}
                </p>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100px" }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
                  className="h-1 bg-gradient-to-r from-primary to-secondary"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
