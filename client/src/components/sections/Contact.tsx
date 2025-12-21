import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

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
    toast({
      title: "TRANSMISSION RECEIVED",
      description: "Your signal has been encrypted and queued for processing.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full filter blur-3xl opacity-30 animate-pulse" />

      <div className="container px-6 md:px-12 grid md:grid-cols-2 gap-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
            // ENCRYPTION PROTOCOL
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black mb-8 neon-primary leading-tight">
            INITIATE CONTACT
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-md font-mono leading-relaxed">
            Upload your mission parameters. We'll analyze, iterate, and deploy your digital transformation.
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex items-center gap-3">
              <span className="text-secondary">$</span>
              <span>nexus@digital-systems.io</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-secondary">$</span>
              <span>+1-NEXUS-HACKER</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-secondary">$</span>
              <span>0xNEXUS.DIGITAL</span>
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
                    <FormLabel className="text-sm uppercase tracking-widest font-bold">User ID</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="ENTER IDENTIFIER"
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
                    <FormLabel className="text-sm uppercase tracking-widest font-bold">Relay Address</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="user@encrypted.io"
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
                    <FormLabel className="text-sm uppercase tracking-widest font-bold">Transmission</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="ENCODE YOUR MESSAGE..."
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
                ENCRYPT & SEND
              </motion.button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
