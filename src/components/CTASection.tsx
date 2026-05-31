import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="rounded-2xl bg-primary px-8 py-16 text-center sm:px-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-primary-foreground">
            Start managing tasks the smarter way
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Join thousands of teams who use TaskFlow to ship faster and stay organized.
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="mt-8 gap-2 font-semibold"
          >
            Get started — it's free
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
