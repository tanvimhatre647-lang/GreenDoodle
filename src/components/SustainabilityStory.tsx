import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Leaf, Recycle, Heart, TreePine, Award, Users } from "lucide-react";

const SustainabilityStory = () => {
  const stats = [
    { icon: TreePine, value: "50k+", label: "Trees Saved", color: "text-accent-foreground" },
    { icon: Recycle, value: "100%", label: "Recycled Materials", color: "text-primary" },
    { icon: Users, value: "10k+", label: "Happy Creators", color: "text-earth-foreground" },
    { icon: Award, value: "15+", label: "Eco Certifications", color: "text-accent-foreground" }
  ];

  const principles = [
    {
      icon: Leaf,
      title: "Sustainable Sourcing",
      description: "All our materials are responsibly sourced from certified sustainable suppliers who share our commitment to environmental protection."
    },
    {
      icon: Recycle,
      title: "Circular Design",
      description: "Every product is designed with its end-of-life in mind, ensuring materials can be recycled or composted after use."
    },
    {
      icon: Heart,
      title: "Community Impact",
      description: "10% of profits go directly to reforestation projects and environmental education programs in local communities."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="eco-badge">
              <Heart className="w-4 h-4 mr-1" />
              Our Mission
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-hero text-4xl md:text-5xl">Artful stationery.</span>{" "}
            <span className="text-foreground">Earth-kind decor.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At GreenDoodle, we believe that beautiful design and environmental responsibility 
            go hand in hand. Every product tells a story of sustainability, craftsmanship, and care for our planet.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-border/50 hover:shadow-soft transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col items-center space-y-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Principles */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {principles.map((principle, index) => (
            <Card key={index} className="border-border/50 hover:shadow-nature transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                    <principle.icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground">
                    {principle.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-cream/50 to-secondary/20 rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold">
              <span className="text-hero">Join our mission</span>{" "}
              <span className="text-foreground">for a greener tomorrow</span>
            </h3>
            
            <p className="text-muted-foreground text-lg">
              Every purchase you make contributes to a more sustainable future. 
              Together, we can create beautiful things while caring for our planet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Start Shopping Sustainably
              </Button>
              <Button variant="outline" size="lg">
                Learn More About Our Process
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilityStory;