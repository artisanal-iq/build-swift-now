import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Rocket, Search, HelpCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <>
      <SEO
        title="Page Not Found (404) | SprintBuild"
        description="The page you're looking for doesn't exist. Return to SprintBuild to explore how we build production-ready software in 2 weeks."
      />
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-6xl font-bold mb-4 text-foreground">404</h1>
          <p className="text-xl text-muted-foreground mb-2">Page not found</p>
          <p className="text-muted-foreground mb-8">
            The page at <code className="bg-muted px-2 py-1 rounded text-sm">{location.pathname}</code> doesn't exist.
            It may have moved or the link may be incorrect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-primary shadow-elegant">
              <Link to="/">
                <Rocket className="mr-2 w-5 h-5" />
                Return to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/start">
                Start Your Build
              </Link>
            </Button>
          </div>
          <div className="mt-8 text-sm text-muted-foreground">
            <p>Popular pages:</p>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              <Link to="/how-it-works" className="text-primary hover:underline">How It Works</Link>
              <Link to="/faq" className="text-primary hover:underline">FAQ</Link>
              <Link to="/blog" className="text-primary hover:underline">Blog</Link>
              <Link to="/for-founders" className="text-primary hover:underline">For Founders</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
