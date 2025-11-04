import { Card } from "@/components/ui/card";
import { BookOpen, Target, Users, Zap } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Curated Resources",
    description: "Only the best learning materials from industry experts, updated regularly.",
  },
  {
    icon: Target,
    title: "Interview Focused",
    description: "Every topic aligned with what top companies ask in SDE interviews.",
  },
  {
    icon: Zap,
    title: "Practical Approach",
    description: "Learn by building real projects and solving actual coding problems.",
  },
  {
    icon: Users,
    title: "Complete Coverage",
    description: "From Java basics to advanced system design - everything in one place.",
  },
];

export const Features = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Why This Platform?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            The only resource you'll ever need to become a Java SDE expert
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 border-border bg-card hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-primary/10 w-fit">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
