import { Code2 } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-card border-t border-border">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-card-foreground">JavaSDE Academy</span>
          </div>
          <div className="text-muted-foreground text-sm">
            © 2024 JavaSDE Academy. Master Java, Crack Interviews.
          </div>
        </div>
      </div>
    </footer>
  );
};
