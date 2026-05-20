import { Link } from "react-router-dom";
import { Rocket } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 border-t bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">SprintBuilds</span>
            </div>
            <p className="text-muted-foreground max-w-md">
              Production-quality software built in 14 days for a flat $2,000. 
              Fixed scope, fixed price, zero management. You own the code.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Pages</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
              <Link to="/how-it-works" className="hover:text-foreground transition-colors">How It Works</Link>
              <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              <Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <a href="mailto:hello@sprintbuilds.dev" className="hover:text-foreground transition-colors">
                hello@sprintbuilds.dev
              </a>
              <Link to="/call" className="hover:text-foreground transition-colors">Book a Call</Link>
              <Link to="/start" className="hover:text-foreground transition-colors">Start Your Build</Link>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SprintBuilds. Custom software as a product, not a service.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
