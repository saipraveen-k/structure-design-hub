import { GitBranch, Zap, BarChart3, Brain, FileText, Network } from "lucide-react";

const features = [
  {
    icon: GitBranch,
    title: "Task Decomposition",
    description: "Breaks big problems into smaller, manageable tasks for parallel processing and efficient execution.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Zap,
    title: "Smart Execution",
    description: "Runs tasks in parallel with intelligent auto-retry mechanisms for maximum reliability and speed.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: BarChart3,
    title: "Result Ranking",
    description: "Combines and ranks outputs by confidence and accuracy for reliable drug repurposing decisions.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Brain,
    title: "Master Orchestrator",
    description: "LLM-based planner for adaptive workflow management, coordinating multiple specialized AI agents.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: FileText,
    title: "Document Enrichment",
    description: "Upload internal documents for context enrichment and enhanced research query understanding.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Network,
    title: "RAG Architecture",
    description: "Advanced retrieval-augmented generation with adaptive, agentic, and hybrid approaches.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-secondary/30" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Core <span className="text-gradient">Functions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Powered by advanced AI orchestration and multi-agent coordination for intelligent drug repurposing research.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 border border-border/50 hover:border-primary/30 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl gradient-glow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
