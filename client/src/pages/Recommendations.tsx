import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, Home, Droplets, Zap, PaintBucket, Hammer, ArrowRight, Lightbulb, Shield, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Mock database of recommendations - BUDGET FRIENDLY FOCUSED
const RECOMMENDATIONS_DB = [
  {
    id: 1,
    title: "Kitchen Cabinet Refinishing",
    category: "Interior",
    roi: 90,
    cost: "Low",
    impact: "High",
    description: "Instead of replacing, repaint existing cabinets and change handles for a modern look under ₹15,000.",
    icon: Hammer,
    color: "text-blue-500 bg-blue-50",
    tags: ["resale", "comfort", "budget"]
  },
  {
    id: 2,
    title: "LED Lighting Upgrade",
    category: "Energy",
    roi: 85,
    cost: "Low",
    impact: "Medium",
    description: "Replace old tube lights with warm white LEDs and add strip lights under cabinets. Instant ambiance.",
    icon: Lightbulb,
    color: "text-yellow-500 bg-yellow-50",
    tags: ["energy", "comfort", "budget"]
  },
  {
    id: 3,
    title: "Balcony / Indoor Garden",
    category: "Decor",
    roi: 75,
    cost: "Low",
    impact: "High",
    description: "Add vertical planters, Tulsi pot, and easy-maintenance plants like Snake Plant or Money Plant.",
    icon: Sprout,
    color: "text-green-500 bg-green-50",
    tags: ["comfort", "budget"]
  },
  {
    id: 4,
    title: "Accent Wall (Texture Paint)",
    category: "Interior",
    roi: 95,
    cost: "Low",
    impact: "High",
    description: "Create a focal point in the living room using texture paint or stencils instead of expensive wallpaper.",
    icon: PaintBucket,
    color: "text-purple-500 bg-purple-50",
    tags: ["resale", "comfort", "budget"]
  },
  {
    id: 5,
    title: "Bathroom Fixture Update",
    category: "Interior",
    roi: 80,
    cost: "Low",
    impact: "Medium",
    description: "Replace old plastic taps with chrome-finish faucets and a new showerhead. Huge visual upgrade.",
    icon: Droplets,
    color: "text-cyan-500 bg-cyan-50",
    tags: ["resale", "budget"]
  },
  {
    id: 6,
    title: "Safety Door / Grill Paint",
    category: "Exterior",
    roi: 60,
    cost: "Low",
    impact: "Medium",
    description: "Fresh coat of paint on window grills and the main safety door improves curb appeal and rust protection.",
    icon: Shield,
    color: "text-slate-500 bg-slate-50",
    tags: ["security", "maintenance"]
  }
];

export default function Recommendations() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split('?')[1]);
  
  const propertyType = params.get("propertyType") || "Property";
  const goal = params.get("goal") || "general";
  const locationName = params.get("location") || "your area";

  // Simple filter logic
  const recommendations = RECOMMENDATIONS_DB.filter(rec => {
    if (goal === "energy") return rec.category === "Energy" || rec.tags.includes("energy");
    // For budget requests, we show everything as the DB is now optimized for it, 
    // but we could filter specifically for "Low" cost if we had mixed data.
    return true; 
  });

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-secondary text-secondary-foreground hover:bg-secondary/80">
            Budget Analysis Complete
          </Badge>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Budget-Friendly Upgrades for your {propertyType}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We've curated high-impact, low-cost improvements specifically for Indian homes in {locationName}. 
            Maximize value without breaking the bank.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <SummaryCard 
            title="Value for Money" 
            value="High" 
            desc="Focus on DIY & Low Cost Materials"
            icon={<TrendingUpIcon className="text-emerald-500 w-6 h-6" />}
          />
          <SummaryCard 
            title="Avg. Cost" 
            value="< ₹50k" 
            desc="Per major improvement"
            icon={<BarChart3 className="text-blue-500 w-6 h-6" />}
          />
          <SummaryCard 
            title="Est. Savings" 
            value="₹25,000" 
            desc="By choosing smart alternatives"
            icon={<Zap className="text-yellow-500 w-6 h-6" />}
          />
        </div>

        <h2 className="text-2xl font-bold text-primary mb-6">Top Budget Recommendations</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, idx) => (
            <RecommendationCard key={rec.id} data={rec} index={idx} />
          ))}
        </div>

        <div className="mt-16 bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Need a Handyman?</h2>
            <p className="mb-8 text-primary-foreground/80 max-w-xl mx-auto">
              Find reliable local workers for painting, electrical, and carpentry work at standard rates.
            </p>
            <Button size="lg" variant="secondary" className="font-bold">
              Find Local Workers
            </Button>
          </div>
          {/* Abstract decoration */}
          <div className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-3xl z-0" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, desc, icon }: any) {
  return (
    <Card>
      <CardContent className="p-6 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-primary">{value}</h3>
          <p className="text-xs text-muted-foreground mt-1">{desc}</p>
        </div>
        <div className="p-3 bg-muted rounded-lg">
          {icon}
        </div>
      </CardContent>
    </Card>
  )
}

function RecommendationCard({ data, index }: { data: any, index: number }) {
  const Icon = data.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-secondary flex flex-col">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
          <div className="space-y-1">
            <Badge variant="outline" className="mb-2">{data.category}</Badge>
            <CardTitle className="text-lg leading-tight">{data.title}</CardTitle>
          </div>
          <div className={`p-2 rounded-full ${data.color} shrink-0 ml-2`}>
            <Icon className="w-5 h-5" />
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {data.description}
          </p>
          
          <div className="space-y-3 mt-auto">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Value Impact</span>
                <span className="text-secondary font-bold">{data.roi}%</span>
              </div>
              <Progress value={Math.min(data.roi, 100)} className="h-2 bg-muted" />
            </div>
            
            <div className="flex gap-4 text-sm">
               <div className="flex items-center gap-1">
                 <span className="text-muted-foreground">Cost:</span>
                 <span className="font-medium text-green-600">{data.cost}</span>
               </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-0">
           <Button variant="ghost" className="w-full justify-between group hover:bg-secondary/10 hover:text-secondary-foreground">
             DIY Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function TrendingUpIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}
