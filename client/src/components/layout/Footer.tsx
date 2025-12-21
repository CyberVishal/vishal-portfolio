export default function Footer() {
  return (
    <footer className="bg-secondary/10 border-t-2 border-primary/30 py-12 font-mono">
      <div className="container px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-lg font-serif font-black tracking-widest text-secondary">
          NEXUS DIGITAL SYSTEMS
        </div>

        <div className="text-xs text-muted-foreground uppercase tracking-widest">
          © {new Date().getFullYear()} NEXUS // OPERATING ON MAINFRAME
        </div>

        <div className="flex gap-8 text-xs uppercase tracking-widest">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            GITHUB
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            TWITTER
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            DISCORD
          </a>
        </div>
      </div>
    </footer>
  );
}
