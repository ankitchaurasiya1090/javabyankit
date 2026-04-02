import { Code2, Terminal, User } from "lucide-react";
import { UserMenu } from "./UserMenu";
import { Button } from "./ui/button";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-7xl items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-bold text-xl">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline">Java Mastery</span>
        </a>
        <div className="flex items-center gap-3">
          <a href="/portfolio">
            <Button variant="outline" size="sm" className="gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Portfolio</span>
            </Button>
          </a>
          <a href="/compiler">
            <Button variant="outline" size="sm" className="gap-2">
              <Terminal className="h-4 w-4" />
              <span className="hidden sm:inline">Compiler</span>
            </Button>
          </a>
          <UserMenu />
        </div>
      </div>
    </header>
  );
};
