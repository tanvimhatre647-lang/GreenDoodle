import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

const Splash = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Logo and Branding */}
        <div className="space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center mx-auto">
            <Leaf className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground font-caveat">GreenDoodle</h1>
          <p className="text-muted-foreground text-lg">
            Sustainable products for a better tomorrow
          </p>
        </div>

        {/* Description */}
        <div className="bg-white rounded-xl p-6 shadow-lg space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">Welcome!</h2>
          <p className="text-muted-foreground">
            Explore our collection of eco-friendly, sustainably crafted products. Choose how you want to get started.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button className="w-full" size="lg" onClick={() => navigate("/auth?mode=create")}>Create Account</Button>
          <Button className="w-full" size="lg" variant="outline" onClick={() => navigate("/auth?mode=login")}>Login</Button>
          <Button className="w-full" size="lg" variant="ghost" onClick={() => navigate("/auth?mode=guest")}>Enter as Guest</Button>
        </div>

        {/* Footer */}
        <p className="text-sm text-muted-foreground">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Splash;
