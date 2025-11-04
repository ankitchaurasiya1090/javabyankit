import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Resource {
  title: string;
  url: string;
  type: "article" | "video" | "course" | "practice";
}

interface TopicCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  resources: Resource[];
  color: string;
}

export const TopicCard = ({ icon: Icon, title, description, difficulty, resources, color }: TopicCardProps) => {
  const difficultyColors = {
    Beginner: "bg-green-500/10 text-green-600 border-green-500/20",
    Intermediate: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Advanced: "bg-red-500/10 text-red-600 border-red-500/20",
  };

  return (
    <Card className="group relative overflow-hidden border-border bg-card hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1">
      <div className={`absolute top-0 left-0 w-1 h-full ${color} transition-all duration-300 group-hover:w-2`}></div>
      
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
            <Icon className="h-6 w-6" style={{ color: `hsl(${color.match(/\d+/)?.[0]} 100% 50%)` }} />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex items-center gap-2 text-sm font-medium text-card-foreground">
            <CheckCircle2 className="h-4 w-4 text-secondary" />
            Top Resources
          </div>
          <div className="space-y-1.5">
            {resources.slice(0, 3).map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors group/link"
              >
                <span className="text-sm text-muted-foreground group-hover/link:text-card-foreground transition-colors">
                  {resource.title}
                </span>
                <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover/link:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>

        <Button 
          variant="outline" 
          className="w-full mt-4 border-border hover:border-primary hover:text-primary transition-colors"
          onClick={() => window.open(resources[0]?.url, '_blank')}
        >
          Start Learning
        </Button>
      </div>
    </Card>
  );
};
