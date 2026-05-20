import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Rocket, Menu, X } from "lucide-react";

interface HeaderProps {
  ctaLabel?: string;
  ctaLink?: string;
  showNavLinks?: boolean;
}

const Header = ({ ctaLabel = "Start Your Sprint Build", ctaLink = "/start", showNavLinks = true }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">SprintBuilds</span>
        </Link>
        
        {showNavLinks && (
          <>
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</Link>
              <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
              <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button asChild variant="ghost" size="sm">
                <Link to="/call">Book a Free Scope Call</Link>
              </Button>
              <Button asChild size="sm" className="bg-gradient-primary shadow-elegant">
                <Link to={ctaLink}>{ctaLabel}</Link>
              </Button>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </>
        )}
      </div>

      {/* Mobile menu */}
      {showNavLinks && mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
            <Link to="/how-it-works" className="text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>How It Works</Link>
            <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
            <div className="pt-2 space-y-2">
              <Button asChild variant="outline" className="w-full">
                <Link to="/call" onClick={() => setMobileMenuOpen(false)}>Book a Free Scope Call</Link>
              </Button>
              <Button asChild className="w-full bg-gradient-primary shadow-elegant">
                <Link to={ctaLink} onClick={() => setMobileMenuOpen(false)}>{ctaLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
