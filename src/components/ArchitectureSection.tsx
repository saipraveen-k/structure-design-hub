import { Monitor, Bot, Cog, Target, ArrowRight, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: Monitor,
    title: "Frontend (Web UI)",
    items: [
      "User prompt entry for research queries",
      "Results dashboard with ranked outputs",
      "File upload for document enrichment",
    ],
    color: "bg-primary",
  },
  {
    icon: Bot,
    title: "Master Agent",
    items: [
      "LLM-based planner (adaptive workflow)",
      "Coordinates multiple specialized agents",
      "Intelligent task distribution",
    ],
    color: "bg-accent",
  },
  {
    icon: Cog,
    title: "Core Functions",
    items: [
      "Task decomposition & splitting",
      "Aggregation & ranking by confidence",
      "Parallel execution with auto-retry",
    ],
    color: "bg-primary",
  },
  {
    icon: Target,
    title: "Outcome",
    items: [
      "Streamlined, autonomous AI system",
      "Intelligent drug repurposing decisions",
      "High accuracy ranked results",
    ],
    color: "bg-accent",
  },
];

const ArchitectureSection = () => {
  return (
    <section id="architecture" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Solution <span className="text-gradient">Architecture</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            End-to-end AI pipeline from research query to intelligent drug repurposing outcomes.
          </p>
        </div>

        {/* Architecture Flow */}
        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary -translate-y-1/2 z-0" />

          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                {/* Arrow (Mobile/Tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 z-20">
                    <ChevronRight className="w-6 h-6 text-primary rotate-90" />
                  </div>
                )}

                <div
                  className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:border-primary/30 transition-all duration-300 animate-slide-up h-full"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Step Number */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-lg ${step.color} flex items-center justify-center shadow-soft`}>
                      <step.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Step {index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>

                  {/* Items */}
                  <ul className="space-y-2">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ArrowRight className="w-3 h-3 text-primary mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-card border border-border items-center justify-center shadow-soft">
                    <ChevronRight className="w-4 h-4 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
