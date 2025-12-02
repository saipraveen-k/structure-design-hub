import { TrendingUp, FileText, Clock, CheckCircle2, AlertCircle, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockResults = [
  {
    rank: 1,
    drug: "Metformin",
    confidence: 94,
    indication: "Type 2 Diabetes → Alzheimer's",
    status: "high",
    papers: 127,
  },
  {
    rank: 2,
    drug: "Rapamycin",
    confidence: 89,
    indication: "Immunosuppressant → Anti-aging",
    status: "high",
    papers: 89,
  },
  {
    rank: 3,
    drug: "Aspirin",
    confidence: 76,
    indication: "Pain Relief → Cancer Prevention",
    status: "medium",
    papers: 234,
  },
  {
    rank: 4,
    drug: "Hydroxychloroquine",
    confidence: 62,
    indication: "Malaria → Autoimmune",
    status: "medium",
    papers: 56,
  },
];

const DashboardPreview = () => {
  return (
    <section id="dashboard" className="py-24 relative">
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Results <span className="text-gradient">Dashboard</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Ranked results with confidence scores, supporting evidence, and visual insights.
          </p>
        </div>

        {/* Dashboard Mock */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl shadow-elevated border border-border/50 overflow-hidden animate-slide-up">
            {/* Dashboard Header */}
            <div className="px-6 py-4 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Drug Repurposing Candidates
                </h3>
                <p className="text-sm text-muted-foreground">
                  Query: "Find repurposing candidates for Alzheimer's disease"
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  2.3s
                </span>
                <span className="flex items-center gap-1.5 text-sm text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                  4 results
                </span>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-border bg-secondary/20">
              {[
                { icon: FileText, label: "Papers Analyzed", value: "1,247" },
                { icon: TrendingUp, label: "Avg. Confidence", value: "80.3%" },
                { icon: BarChart3, label: "Tasks Executed", value: "12" },
                { icon: CheckCircle2, label: "Success Rate", value: "100%" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/40">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Rank
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Drug Candidate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Indication
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Confidence
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Evidence
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {mockResults.map((result) => (
                    <tr key={result.rank} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm ${
                          result.rank === 1 ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                        }`}>
                          {result.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">{result.drug}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-muted-foreground">{result.indication}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${result.status === "high" ? "gradient-primary" : "bg-accent"}`}
                              style={{ width: `${result.confidence}%` }}
                            />
                          </div>
                          <span className={`text-sm font-medium ${result.status === "high" ? "text-primary" : "text-accent"}`}>
                            {result.confidence}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <FileText className="w-4 h-4" />
                          {result.papers} papers
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Dashboard Footer */}
            <div className="px-6 py-4 border-t border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Results ranked by confidence and relevance
              </span>
              <Button variant="hero" size="sm">
                Export Results
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
