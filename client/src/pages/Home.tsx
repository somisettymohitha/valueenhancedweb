import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, ShieldCheck, Leaf } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/modern_luxury_home_exterior_at_twilight.png";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Luxury Home" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight"
          >
            Maximize Your <br className="hidden md:block" />
            <span className="text-secondary-foreground">Property Value</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-8 font-light"
          >
            Get AI-driven renovation insights and energy efficiency recommendations tailored to your specific property type and location.
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/evaluate">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8 py-6 rounded-full">
                Start Free Evaluation <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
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
