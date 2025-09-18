import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Leaf, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate subscription
    setIsSubscribed(true);
    toast({
      title: "Welcome to GreenDoodle! 🌱",
      description: "You'll receive our latest eco-friendly designs and sustainability tips.",
    });
    
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail("");
    }, 3000);
  };

  const benefits = [
    "Get 15% off your first order",
    "Weekly eco-friendly design inspiration",
    "Early access to new collections",
    "Sustainable living tips & DIY guides"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto border-border/50 shadow-nature">
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Content */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="eco-badge">
                      <Leaf className="w-4 h-4 mr-1" />
                      Join Our Community
                    </span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold">
                    <span className="text-hero text-4xl md:text-5xl">Doodle green,</span>{" "}
                    <span className="text-foreground">live clean</span>
                  </h2>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Join thousands of eco-conscious creators who receive our weekly 
                    inspiration, exclusive designs, and sustainable living tips.
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-accent-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {!isSubscribed ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-3">
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 text-base border-border/50 focus:border-primary"
                        required
                      />
                      
                      <Button 
                        type="submit" 
                        variant="hero" 
                        size="lg" 
                        className="w-full"
                        disabled={!email}
                      >
                        Subscribe & Save 15%
                      </Button>
                    </div>
                    
                    <p className="text-xs text-muted-foreground text-center">
                      By subscribing, you agree to receive marketing emails. 
                      Unsubscribe anytime. We respect your privacy.
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/5 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        Welcome to the GreenDoodle family! 🌱
                      </h3>
                      <p className="text-muted-foreground">
                        Check your inbox for your 15% discount code and first dose of eco-inspiration.
                      </p>
                    </div>
                  </div>
                )}

                {/* Trust indicators */}
                <div className="flex items-center justify-center space-x-6 pt-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Leaf className="w-4 h-4 text-accent-foreground" />
                    <span>10k+ subscribers</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4 text-accent-foreground" />
                    <span>No spam, ever</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;