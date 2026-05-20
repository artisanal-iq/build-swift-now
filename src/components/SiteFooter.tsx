import { Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export const SiteFooter = () => {
  return (
    <footer className="py-12 border-t bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SprintBuilds</span>
          </div>

          <div className="flex items-center space-x-8 text-sm text-muted-foreground">
            <Link to="/compare" className="hover:text-foreground transition-colors">
              Comparisons
            </Link>
            <span className="text-muted-foreground">|</span>
            <a href="mailto:hello@sprintbuilds.dev" className="hover:text-foreground transition-colors">
              hello@sprintbuilds.dev
            </a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          © 2024 SprintBuilds. Built for founders who ship fast.
        </div>
      </div>
    </footer>
  );
};
