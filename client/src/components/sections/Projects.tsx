import { motion } from "framer-motion";
import kitchenImg from "@assets/generated_images/modern_kitchen_interior_design.png";
import bedroomImg from "@assets/generated_images/luxury_bedroom_interior_design.png";
import officeImg from "@assets/generated_images/creative_office_space_interior.png";

const projects = [
  {
    id: 1,
    title: "The Stone Residence",
    category: "Residential",
    image: kitchenImg,
  },
  {
    id: 2,
    title: "Azure Penthouse",
    category: "Luxury",
    image: bedroomImg,
  },
  {
    id: 3,
    title: "Canvas Studio",
    category: "Commercial",
    image: officeImg,
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-24 bg-muted/30">
      <div className="container px-6 md:px-12">
        <h2 className="text-4xl md:text-5xl mb-12 md:mb-20 text-center">Selected Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="flex justify-between items-baseline border-b border-border pb-4 group-hover:border-primary transition-colors">
                <h3 className="text-xl font-serif group-hover:text-primary transition-colors">{project.title}</h3>
                <span className="text-sm text-muted-foreground uppercase tracking-widest">{project.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
