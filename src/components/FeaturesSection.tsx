import { motion } from "framer-motion";
import { Inbox, LayoutGrid, Users, Zap } from "lucide-react";

const features = [
  {
    icon: Inbox,
    title: "Inbox",
    description:
      "When it's on your mind, it goes in your Inbox. Capture your to-dos from anywhere, anytime.",
  },
  {
    icon: LayoutGrid,
    title: "Boards",
    description:
      "Your to-do list may be long, but it can be organized. Drag and drop tasks across customizable boards.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Assign tasks, share updates, and keep everyone aligned with real-time collaboration features.",
  },
  {
    icon: Zap,
    title: "Automations",
    description:
      "Let TaskFlow handle the busywork. Set up rules to automatically move, assign, and update tasks.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            TaskFlow 101
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-foreground">
            Your productivity powerhouse
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Stay organized and efficient with Inbox, Boards, and Planner. Every
            to-do, idea, or responsibility finds its place.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="group rounded-xl border p-6 hover:border-primary/30 hover:shadow-sm transition-all"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold font-display text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
