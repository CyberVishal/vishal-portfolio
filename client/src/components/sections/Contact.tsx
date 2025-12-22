import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "MESSAGE RECEIVED",
      description: "Thanks for reaching out! I'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full filter blur-3xl opacity-30 animate-pulse" />

      <div className="container px-6 md:px-12 grid md:grid-cols-2 gap-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // CONTACT PROTOCOL
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black mb-8 neon-primary leading-tight">
            LET'S CONNECT
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-md font-mono leading-relaxed">
            Ready for a collaboration? Let's discuss cybersecurity, innovative projects, or opportunities to make an impact.
          </p>

          <div className="space-y-6">
            <a
              href="mailto:vishalsandilya04@gmail.com"
              className="flex items-start gap-4 p-4 border-l-2 border-primary hover:border-secondary transition-all duration-300 group"
            >
              <Mail className="w-6 h-6 text-primary group-hover:text-secondary transition-colors flex-shrink-0 mt-1" />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-secondary mb-1">Email</div>
                <div className="font-mono text-sm hover:text-primary transition-colors">vishalsandilya04@gmail.com</div>
              </div>
            </a>

            <a
              href="tel:+919142198033"
              className="flex items-start gap-4 p-4 border-l-2 border-secondary hover:border-primary transition-all duration-300 group"
            >
              <Phone className="w-6 h-6 text-secondary group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-1">Phone</div>
                <div className="font-mono text-sm hover:text-secondary transition-colors">+91-9142198033</div>
              </div>
            </a>

            <div className="flex items-start gap-4 p-4 border-l-2 border-accent">
              <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-accent mb-1">Location</div>
                <div className="font-mono text-sm">Bhubaneswar, Odisha</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <motion.a
                href="https://www.linkedin.com/in/vishal-tiwari-40b9491b0"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, boxShadow: "0 0 20px #00ffff" }}
                className="p-3 border-2 border-secondary text-secondary hover:bg-secondary hover:text-background transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://github.com/CyberVishal"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, boxShadow: "0 0 20px #ff00ff" }}
                className="p-3 border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card/50 backdrop-blur-sm border-2 border-primary/30 p-8 hover:border-primary/70 transition-all duration-300"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm uppercase tracking-widest font-bold">NAME</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="YOUR_NAME"
                        {...field}
                        className="bg-background border-muted focus-visible:ring-primary focus-visible:border-primary rounded-none h-12 font-mono uppercase text-sm"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm uppercase tracking-widest font-bold">EMAIL</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="your@email.com"
                        {...field}
                        className="bg-background border-muted focus-visible:ring-primary focus-visible:border-primary rounded-none h-12 font-mono"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm uppercase tracking-widest font-bold">MESSAGE</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="YOUR_MESSAGE_HERE..."
                        {...field}
                        className="bg-background border-muted focus-visible:ring-primary focus-visible:border-primary rounded-none min-h-[150px] font-mono text-sm uppercase"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <motion.button
                whileHover={{ boxShadow: "0 0 30px #ff00ff" }}
                type="submit"
                className="w-full h-12 text-base font-bold uppercase tracking-widest rounded-none border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300 font-mono"
              >
                SEND MESSAGE
              </motion.button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
