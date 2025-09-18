import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Recycle, Heart } from "lucide-react";
import heroStationery from "@/assets/hero-stationery.jpg";

const Hero = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-cream via-background to-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <span className="eco-badge">
                  <Leaf className="w-4 h-4 mr-1" />
                  100% Sustainable
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-hero text-5xl md:text-6xl lg:text-7xl block mb-2">
                  Creativity meets
                </span>
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  sustainability
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                Discover beautifully designed stationery and decorative items crafted 
                from eco-friendly materials. Every purchase plants a seed for a greener future.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Our Sustainability Story
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Recycle className="w-4 h-4 text-accent-foreground" />
                <span>100% Recycled Materials</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Heart className="w-4 h-4 text-destructive" />
                <span>Loved by 10k+ Creators</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative organic-blob overflow-hidden shadow-nature">
              <img
                src={heroStationery}
                alt="Eco-friendly stationery collection featuring recycled notebooks, bamboo pens, and sustainable office supplies"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-8 -left-6 w-16 h-16 bg-primary/10 rounded-full blur-lg"></div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-4 w-2 h-32 bg-gradient-to-b from-primary/20 to-transparent rounded-full"></div>
      <div className="absolute bottom-1/4 right-8 w-1 h-24 bg-gradient-to-b from-accent/30 to-transparent rounded-full"></div>
    </section>
  );
};

export default Hero;