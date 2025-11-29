import { motion } from "framer-motion";
import { MapPin, BedDouble, Bath, Square, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

import apartmentImg from "@assets/generated_images/modern_high-rise_indian_apartment_interior.png";
import keralaImg from "@assets/generated_images/traditional_kerala_style_house_exterior.png";
import villaImg from "@assets/generated_images/modern_gated_community_villa_in_bangalore.png";

const PROPERTIES = [
  {
    id: 1,
    title: "Luxury Sea-View Apartment",
    location: "Worli, Mumbai",
    price: "₹4.5 Cr",
    beds: 3,
    baths: 3,
    sqft: 1800,
    image: apartmentImg,
    type: "Apartment",
    rating: 4.8,
    tag: "High Appreciation"
  },
  {
    id: 2,
    title: "Traditional Heritage Villa",
    location: "Fort Kochi, Kerala",
    price: "₹2.2 Cr",
    beds: 4,
    baths: 4,
    sqft: 3200,
    image: keralaImg,
    type: "Villa",
    rating: 4.9,
    tag: "Renovation Gem"
  },
  {
    id: 3,
    title: "Gated Community Villa",
    location: "Whitefield, Bangalore",
    price: "₹3.8 Cr",
    beds: 4,
    baths: 5,
    sqft: 4500,
    image: villaImg,
    type: "Villa",
    rating: 4.7,
    tag: "Move-in Ready"
  },
  {
    id: 4,
    title: "Modern Suburban Home",
    location: "Gachibowli, Hyderabad",
    price: "₹1.9 Cr",
    beds: 3,
    baths: 3,
    sqft: 2400,
    // Reusing an image for mockup purposes, normally would generate unique
    image: villaImg, 
    type: "Independent House",
    rating: 4.6,
    tag: "Family Friendly"
  },
  {
    id: 5,
    title: "City Center Penthouse",
    location: "Connaught Place, New Delhi",
    price: "₹6.5 Cr",
    beds: 4,
    baths: 4,
    sqft: 3000,
    image: apartmentImg,
    type: "Penthouse",
    rating: 4.9,
    tag: "Premium"
  },
  {
    id: 6,
    title: "Riverside Cottage",
    location: "North Goa",
    price: "₹1.5 Cr",
    beds: 2,
    baths: 2,
    sqft: 1500,
    image: keralaImg,
    type: "Cottage",
    rating: 4.5,
    tag: "Vacation Home"
  }
];

export default function Properties() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredProperties = PROPERTIES.filter(p => 
    p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Find Your Dream Home
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore curated properties across India with high appreciation potential and renovation opportunities.
          </p>
          
          <div className="max-w-md mx-auto relative">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by location (e.g., Mumbai, Bangalore)..." 
              className="pl-10 h-12 text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-sm font-bold">
                      {property.tag}
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
                    <p className="text-white font-bold text-xl">{property.price}</p>
                  </div>
                </div>
                
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-primary line-clamp-1">{property.title}</h3>
                      <div className="flex items-center text-muted-foreground text-sm mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {property.location}
                      </div>
                    </div>
                    <div className="flex items-center bg-secondary/10 px-2 py-1 rounded text-xs font-bold text-secondary-foreground">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {property.rating}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pb-4">
                  <div className="flex justify-between text-sm text-muted-foreground py-4 border-t border-b border-border/50">
                    <div className="flex flex-col items-center">
                      <BedDouble className="w-5 h-5 mb-1 text-primary/70" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Bath className="w-5 h-5 mb-1 text-primary/70" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Square className="w-5 h-5 mb-1 text-primary/70" />
                      <span>{property.sqft} sqft</span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="mt-auto pt-0">
                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    View Details <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-medium text-muted-foreground">No properties found matching your search.</h3>
            <Button 
              variant="link" 
              onClick={() => setSearchTerm("")}
              className="mt-2 text-primary"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
