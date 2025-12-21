import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary/10 border-t-2 border-primary/30 py-12 font-mono">
      <div className="container px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-lg font-serif font-black tracking-widest text-secondary">
            VISHAL TIWARI
          </div>

          <div className="text-xs text-muted-foreground uppercase tracking-widest text-center">
            © {new Date().getFullYear()} VISHAL TIWARI // B.TECH CSE (IoT & CYBER SECURITY)
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-muted text-muted-foreground hover:text-primary hover:border-primary transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-muted text-muted-foreground hover:text-secondary hover:border-secondary transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:vishalsandilya04@gmail.com"
              className="p-2 border border-muted text-muted-foreground hover:text-accent hover:border-accent transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
