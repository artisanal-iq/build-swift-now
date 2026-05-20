import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Rocket, MessageSquare } from "lucide-react";

interface SiteHeaderProps {
  ctaStartLabel?: string;
  ctaCallLabel?: string;
}

export const SiteHeader = ({
  ctaStartLabel = "Start My Build",
  ctaCallLabel = "Book a Call",
}: SiteHeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">SprintBuilds</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link to="/compare" className="text-muted-foreground hover:text-foreground transition-colors">
            Comparisons
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to="/call">{ctaCallLabel}</Link>
          </Button>
          <Button asChild size="sm" className="bg-gradient-primary shadow-elegant">
            <Link to="/start">{ctaStartLabel}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
