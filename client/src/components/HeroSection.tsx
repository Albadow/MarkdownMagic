import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onConvertClick: () => void;
}

export default function HeroSection({ onConvertClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-chart-2 to-primary">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-chart-2/80 to-primary/80 animate-pulse-glow" />
      
      {/* Dark wash for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/30" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="space-y-6">
          {/* Main headline with staggered animation */}
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-tight animate-fade-in-up"
            style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
          >
            Turn any web page into{" "}
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              clean Markdown
            </span>{" "}
            in one click.
          </h1>
          
          {/* Sub-headline */}
          <p 
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
          >
            Paste a URL, get a downloadable .md file—no sign-up, no clutter.
          </p>
          
          {/* CTA Button */}
          <div 
            className="pt-8 animate-fade-in-up"
            style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
          >
            <Button
              onClick={onConvertClick}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-lg font-medium shadow-xl hover:shadow-2xl transition-all duration-300 group"
              data-testid="button-convert-now"
            >
              Convert Now
              <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}