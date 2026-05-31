import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background py-20 lg:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-foreground leading-tight">
              Capture, organize, and tackle your tasks from{" "}
              <span className="text-primary">anywhere.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Escape the clutter and chaos—unleash your productivity with
              TaskFlow. Manage projects, track progress, and collaborate with
              your team effortlessly.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md">
              <Input
                placeholder="Email"
                className="h-12 bg-background"
              />
              <Button variant="hero" size="lg" className="h-12 gap-2">
                Sign up — it's free!
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              No credit card required. Start organizing in seconds.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="rounded-xl border bg-card p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-3 w-3 rounded-full bg-urgent" />
                  <div className="h-3 w-3 rounded-full bg-warning" />
                  <div className="h-3 w-3 rounded-full bg-success" />
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Design system review", status: "In Progress", priority: "high" },
                    { title: "API integration — Sprint 4", status: "To Do", priority: "medium" },
                    { title: "User testing session", status: "Done", priority: "low" },
                    { title: "Deploy v2.1 to production", status: "In Progress", priority: "high" },
                  ].map((task, i) => (
                    <motion.div
                      key={task.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            task.priority === "high"
                              ? "bg-urgent"
                              : task.priority === "medium"
                              ? "bg-warning"
                              : "bg-success"
                          }`}
                        />
                        <span className="text-sm font-medium text-foreground">{task.title}</span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          task.status === "Done"
                            ? "bg-success/10 text-success"
                            : task.status === "In Progress"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {task.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
