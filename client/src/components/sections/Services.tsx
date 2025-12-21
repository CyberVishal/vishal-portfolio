import { motion } from "framer-motion";
import { Compass, PenTool, Layout } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Compass,
    title: "Architectural Planning",
    description: "Holistic structural design that maximizes natural light and spatial flow.",
  },
  {
    icon: Layout,
    title: "Interior Design",
    description: "Curated materials, bespoke furniture, and lighting design for elevated living.",
  },
  {
    icon: PenTool,
    title: "Project Management",
    description: "End-to-end execution, ensuring every detail aligns with the original vision.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl mb-6">Our Expertise</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We don't just fill rooms with furniture; we sculpt experiences. Every line, texture, and shadow is considered.
            </p>
          </div>
          <div className="hidden md:block h-px w-32 bg-border mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full bg-card border-none rounded-none hover:bg-card/80 transition-colors">
                <CardHeader>
                  <service.icon className="w-10 h-10 text-primary mb-4 stroke-1" />
                  <CardTitle className="text-2xl font-serif">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
