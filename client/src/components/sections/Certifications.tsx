import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";

const certifications = [
  {
    title: "Palo Alto Networks",
    items: ["Cloud Security", "Cyber Security", "Network Security"],
  },
  {
    title: "Coursera",
    items: ["Palo Alto Networks Cybersecurity"],
  },
];

const achievements = [
  {
    title: "Coding Ninjas CodeKaze'24",
    detail: "AIR 726 - Achievement Unlocked!",
    icon: Trophy,
  },
  {
    title: "Cricket Team Member",
    detail: "CV Raman Global University",
    icon: Trophy,
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl opacity-20" />

      <div className="container px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // CREDENTIALS & ACHIEVEMENTS
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon-primary mb-6">
            CERTIFICATIONS & AWARDS
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Certifications with Card Stacking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                CERTIFICATIONS
              </h3>
            </div>

            <div className="space-y-6 relative">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, rotateY: -20 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    rotateY: 0,
                    marginTop: index > 0 ? `-${index * 20}px` : 0
                  }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.15, 
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -10,
                    boxShadow: "0 20px 40px rgba(255, 0, 255, 0.3)",
                    marginTop: 0
                  }}
                  style={{ perspective: "1200px" }}
                  className="bg-card/30 border-2 border-muted/30 p-6 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 relative z-10 cursor-pointer"
                >
                  <h4 className="text-lg font-serif font-bold mb-4 text-primary">{cert.title}</h4>
                  <div className="space-y-2">
                    {cert.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm font-mono text-muted-foreground">
                        <span className="text-secondary">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements with Card Stacking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
                <Trophy className="w-8 h-8 text-accent" />
                ACHIEVEMENTS
              </h3>
            </div>

            <div className="space-y-6 relative">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, rotateY: -20 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    rotateY: 0,
                    marginTop: index > 0 ? `-${index * 20}px` : 0
                  }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: 0.1 + index * 0.15, 
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -10,
                    boxShadow: "0 20px 40px rgba(0, 255, 136, 0.3)",
                    marginTop: 0
                  }}
                  style={{ perspective: "1200px" }}
                  className="bg-card/30 border-2 border-accent/30 p-6 backdrop-blur-sm hover:border-accent transition-all duration-300 relative z-10 cursor-pointer"
                >
                  <h4 className="text-lg font-serif font-bold mb-2 text-accent">{achievement.title}</h4>
                  <p className="text-sm font-mono text-muted-foreground">{achievement.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
