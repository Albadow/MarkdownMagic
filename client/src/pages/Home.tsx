import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import ConverterSection from "@/components/ConverterSection";
import FeatureTiles from "@/components/FeatureTiles";
import Footer from "@/components/Footer";

export default function Home() {
  const converterRef = useRef<HTMLDivElement>(null);

  const scrollToConverter = () => {
    converterRef.current?.scrollIntoView({ 
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <div className="min-h-screen">
      <HeroSection onConvertClick={scrollToConverter} />
      <div ref={converterRef}>
        <ConverterSection />
      </div>
      <FeatureTiles />
      <Footer />
    </div>
  );
}