export default function Footer() {
  return (
    <footer className="bg-secondary py-12 border-t border-border">
      <div className="container px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-serif font-bold tracking-tighter text-foreground">
          AURA SPACES
        </div>
        
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Aura Spaces. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Instagram</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
