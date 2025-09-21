import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Download, Smartphone } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "No Tracking",
    description: "Your URLs and data stay private. No analytics, no cookies, no tracking."
  },
  {
    icon: Zap,
    title: "Clean Formatting", 
    description: "Get perfectly formatted Markdown with proper headings, lists, and links."
  },
  {
    icon: Download,
    title: "Instant Download",
    description: "Download your .md file immediately or copy to clipboard with one click."
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    description: "Fully responsive design that works perfectly on desktop, tablet, and mobile."
  }
];

export default function FeatureTiles() {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Why Choose WebToMD?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The fastest, most reliable way to convert web content to Markdown
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="hover-elevate transition-all duration-300 group hover:shadow-lg animate-fade-in-up"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'both'
              }}
              data-testid={`card-feature-${index}`}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}