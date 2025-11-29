import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, Home, Droplets, Zap, PaintBucket, Hammer, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// Mock database of recommendations
const RECOMMENDATIONS_DB = [
  {
    id: 1,
    title: "Kitchen Modernization",
    category: "Interior",
    roi: 85,
    cost: "High",
    impact: "High",
    description: "Update cabinets, install quartz countertops, and upgrade to energy-efficient appliances.",
    icon: Hammer,
    color: "text-blue-500 bg-blue-50",
    tags: ["resale", "comfort"]
  },
  {
    id: 2,
    title: "Smart Thermostat & Insulation",
    category: "Energy",
    roi: 70,
    cost: "Low",
    impact: "Medium",
    description: "Install a learning thermostat and improve attic insulation to reduce HVAC costs by up to 20%.",
    icon: Zap,
    color: "text-yellow-500 bg-yellow-50",
    tags: ["energy", "comfort"]
  },
  {
    id: 3,
    title: "Xeriscaping / Landscaping",
    category: "Exterior",
    roi: 105,
    cost: "Medium",
    impact: "High",
    description: "Improve curb appeal with drought-resistant plants and modern hardscaping.",
    icon: Droplets,
    color: "text-green-500 bg-green-50",
    tags: ["resale", "rental"]
  },
  {
    id: 4,
    title: "Fresh Paint (Neutral Tones)",
    category: "Interior",
    roi: 110,
    cost: "Low",
    impact: "High",
    description: "Repaint walls with light, neutral colors like 'Agreeable Gray' or 'Alabaster' to brighten spaces.",
    icon: PaintBucket,
    color: "text-purple-500 bg-purple-50",
    tags: ["resale", "rental", "comfort"]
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
    if (goal === "resale") return rec.roi > 80;
    return true; // Show all for generic
  });

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-secondary text-secondary-foreground hover:bg-secondary/80">
            Analysis Complete
          </Badge>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Tailored for your {propertyType} in {locationName}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Based on your goal to <span className="font-medium text-foreground capitalize">{goal}</span>, we've identified these high-impact improvements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <SummaryCard 
            title="Estimated Value Increase" 
            value="+12-15%" 
            desc="Potential market value growth"
            icon={<TrendingUpIcon className="text-emerald-500 w-6 h-6" />}
          />
          <SummaryCard 
            title="Projected ROI" 
            value="145%" 
            desc="Average return on recommended updates"
            icon={<BarChart3 className="text-blue-500 w-6 h-6" />}
          />
          <SummaryCard 
            title="Energy Savings" 
            value="₹38,000/yr" 
            desc="Estimated utility cost reduction"
            icon={<Zap className="text-yellow-500 w-6 h-6" />}
          />
        </div>

        <h2 className="text-2xl font-bold text-primary mb-6">Top Recommendations</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {recommendations.map((rec, idx) => (
            <RecommendationCard key={rec.id} data={rec} index={idx} />
          ))}
        </div>

        <div className="mt-16 bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Ready to start your project?</h2>
            <p className="mb-8 text-primary-foreground/80 max-w-xl mx-auto">
              Connect with top-rated local contractors who specialize in these specific improvements.
            </p>
            <Button size="lg" variant="secondary" className="font-bold">
              Find Contractors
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
      <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-secondary">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
          <div className="space-y-1">
            <Badge variant="outline" className="mb-2">{data.category}</Badge>
            <CardTitle className="text-xl">{data.title}</CardTitle>
          </div>
          <div className={`p-2 rounded-full ${data.color}`}>
            <Icon className="w-5 h-5" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {data.description}
          </p>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">ROI Potential</span>
                <span className="text-secondary font-bold">{data.roi}%</span>
              </div>
              <Progress value={Math.min(data.roi, 100)} className="h-2 bg-muted" />
            </div>
            
            <div className="flex gap-4 text-sm">
               <div className="flex items-center gap-1">
                 <span className="text-muted-foreground">Cost:</span>
                 <span className="font-medium">{data.cost}</span>
               </div>
               <div className="flex items-center gap-1">
                 <span className="text-muted-foreground">Impact:</span>
                 <span className="font-medium">{data.impact}</span>
               </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-0">
           <Button variant="ghost" className="w-full justify-between group hover:bg-secondary/10 hover:text-secondary-foreground">
             View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
