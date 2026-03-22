import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import SustainabilityStory from "@/components/SustainabilityStory";
import Reviews from "@/components/Reviews";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { authAPI } from "@/lib/api";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const [user, setUser] = useState<{name:string}|null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("greendoodle_token");
      if (token) {
        try {
          const response = await authAPI.getCurrentUser();
          setUser(response.data.user);
        } catch (error) {
          // Token invalid, clear it
          localStorage.removeItem("greendoodle_token");
          localStorage.removeItem("greendoodle_user");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <div id="about">
          <SustainabilityStory />
        </div>
        <Reviews />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
