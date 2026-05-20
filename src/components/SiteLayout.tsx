import { Button } from "@/components/ui/button"
import { Link, Outlet } from "react-router-dom"
import { Rocket, MessageSquare } from "lucide-react"

/**
 * Shared layout for secondary marketing pages
 * (How It Works, FAQ, Use Cases) with header and footer.
 * The landing page uses SprintBuildsLanding directly.
 */
export function SiteLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SprintBuilds</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link to="/use-cases/founders" className="text-muted-foreground hover:text-foreground transition-colors">
              For Founders
            </Link>
            <Link to="/use-cases/smb" className="text-muted-foreground hover:text-foreground transition-colors">
              For SMBs
            </Link>
            <Link to="/use-cases/agencies" className="text-muted-foreground hover:text-foreground transition-colors">
              For Agencies
            </Link>
            <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
              <Link to="/call">Book a Free Scope Call</Link>
            </Button>
            <Button asChild size="sm" className="bg-gradient-primary shadow-elegant">
              <Link to="/start">Start My Build</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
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
              <Link to="/how-it-works" className="hover:text-foreground transition-colors">How It Works</Link>
              <Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link>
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
    </div>
  )
}
