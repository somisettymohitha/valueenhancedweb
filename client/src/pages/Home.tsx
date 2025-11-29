import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, TrendingUp, ShieldCheck, Leaf, Activity, Zap, Smartphone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import heroImage from "@assets/generated_images/modern_luxury_home_exterior_at_twilight.png";
import ecoImage from "@assets/generated_images/traditional_kerala_style_house_exterior.png";
import budgetImage from "@assets/generated_images/middle_class_indian_housing_society_apartment_complex.png";

// AI Personalization Segments
const SEGMENTS = {
  luxury: {
    title: "Maximize Your Property Value",
    subtitle: "Get AI-driven renovation insights and market analysis tailored for premium real estate assets.",
    image: heroImage,
    cta: "Start Premium Evaluation",
    color: "from-primary/40",
    accent: "text-secondary-foreground"
  },
  eco: {
    title: "Sustainable Living, Higher Value",
    subtitle: "Discover energy-efficient upgrades that reduce carbon footprint and increase property resale value.",
    image: ecoImage,
    cta: "Get Green Assessment",
    color: "from-green-900/40",
    accent: "text-green-400"
  },
  budget: {
    title: "Smart Upgrades, Big Returns",
    subtitle: "Identify high-impact, budget-friendly improvements perfect for first-time sellers and families.",
    image: budgetImage,
    cta: "Find Value Deals",
    color: "from-blue-900/40",
    accent: "text-blue-300"
  }
};

export default function Home() {
  const [segment, setSegment] = useState<"luxury" | "eco" | "budget">("luxury");
  const content = SEGMENTS[segment];

  return (
    <div className="w-full">
      {/* AI Personalization Toggle (Simulation) */}
      <div className="fixed bottom-6 right-6 z-50 bg-white p-4 rounded-xl shadow-2xl border border-border animate-in slide-in-from-bottom-10">
        <div className="flex items-center gap-2 mb-2 text-sm font-bold text-primary">
          <Activity className="w-4 h-4 text-blue-500" />
          AI Front Page Personalization
        </div>
        <p className="text-xs text-muted-foreground mb-3 max-w-[200px]">
          Simulate how the homepage adapts to different user segments.
        </p>
        <Select value={segment} onValueChange={(v: any) => setSegment(v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select Segment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="luxury">Luxury Investor</SelectItem>
            <SelectItem value="eco">Eco-Conscious</SelectItem>
            <SelectItem value="budget">Budget Family</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Dynamic Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div 
            key={segment}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={content.image} 
              alt={content.title} 
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${content.color} backdrop-blur-[1px]`} />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            key={`text-${segment}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-6 text-white border-white/20 bg-white/10 backdrop-blur-md px-4 py-1">
              AI-Powered Real Estate Intelligence
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              {content.title.split(" ").slice(0, -1).join(" ")} <br className="hidden md:block" />
              <span className={content.accent}>{content.title.split(" ").slice(-1)}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto mb-10 font-light drop-shadow-md leading-relaxed">
              {content.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/evaluate">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6 rounded-full font-bold shadow-xl transition-transform hover:scale-105">
                  {content.cta} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/properties">
                <Button variant="outline" size="lg" className="bg-transparent text-white border-white hover:bg-white/20 text-lg px-8 py-6 rounded-full font-medium backdrop-blur-sm">
                  Browse Listings
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Why Use PropValue?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We analyze market trends and construction costs to provide the highest ROI improvements for your home.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<TrendingUp className="h-8 w-8 text-secondary" />}
              title="ROI Analysis"
              description="Understand which renovations bring the highest return on investment in your specific neighborhood."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-8 w-8 text-secondary" />}
              title="Smart Recommendations"
              description="Get tailored suggestions based on your property's age, type, and current condition."
            />
            <FeatureCard 
              icon={<Leaf className="h-8 w-8 text-secondary" />}
              title="Energy Efficiency"
              description="Discover sustainable upgrades that lower utility bills and attract eco-conscious buyers."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 rounded-xl bg-white border border-border shadow-sm hover:shadow-lg transition-all"
    >
      <div className="mb-6 p-3 bg-secondary/10 w-fit rounded-lg">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-primary">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
