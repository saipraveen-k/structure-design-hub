import { Search, Upload, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const HeroSection = () => {
  const [query, setQuery] = useState("");

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gradient-glow opacity-60" />
      
      {/* Floating Elements */}
      <div className="absolute top-40 left-[10%] w-3 h-3 rounded-full bg-primary/30 animate-float" style={{ animationDelay: "0s" }} />
      <div className="absolute top-60 right-[15%] w-4 h-4 rounded-full bg-accent/30 animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-40 left-[20%] w-2 h-2 rounded-full bg-primary/40 animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Drug Repurposing</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Accelerate Drug Discovery with{" "}
            <span className="text-gradient">Intelligent RAG</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Fast, automated AI system for efficient drug repurposing. Break complex queries into tasks, execute in parallel, and get ranked results by accuracy.
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative group">
              <div className="absolute -inset-1 gradient-primary rounded-2xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity" />
              <div className="relative bg-card rounded-xl shadow-elevated border border-border/50 p-2">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 pl-3">
                    <Search className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter your research query... e.g., 'Find repurposing candidates for Alzheimer's'"
                    className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground py-3 text-base"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Button variant="hero" size="lg" className="flex-shrink-0">
                    <span className="hidden sm:inline">Search</span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <Button variant="glass" size="sm" className="gap-2">
                <Upload className="w-4 h-4" />
                Upload Documents
              </Button>
              <span className="text-muted-foreground text-sm">or try:</span>
              <div className="flex flex-wrap gap-2">
                {["COVID-19 treatments", "Cancer biomarkers", "Rare diseases"].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setQuery(suggestion)}
                    className="px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto mt-16 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            {[
              { value: "10x", label: "Faster Discovery" },
              { value: "95%", label: "Accuracy Rate" },
              { value: "24/7", label: "Automated Analysis" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
