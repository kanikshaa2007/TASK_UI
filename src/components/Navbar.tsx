import { Button } from "@/components/ui/button";
import { CheckSquare, ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <CheckSquare className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display text-foreground">TaskFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {["Features", "Solutions", "Plans", "Pricing", "Resources"].map((item) => (
              <button
                key={item}
                className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
                {item !== "Pricing" && <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Log in
          </Button>
          <Button variant="hero" size="sm">
            Get TaskFlow for free
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
