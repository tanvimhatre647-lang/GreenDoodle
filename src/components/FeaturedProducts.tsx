import { useMemo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Leaf, ShoppingBag, ArrowRight } from "lucide-react";
import { productsAPI, cartAPI } from "@/lib/api";

type Product = {
  _id: string;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  reviews: number;
  isEcoFriendly: boolean;
  description: string;
  badge?: string;
};

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll();
        setProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const featured = useMemo(() => products.slice(0, 3), [products]);

  const addToCart = async (product: Product) => {
    try {
      await cartAPI.addToCart(product._id);
      alert(`${product.name} added to cart`);
    } catch (error: any) {
      if (error.response?.status === 401) {
        alert("Please login first");
        navigate("/auth");
      } else {
        alert(error.response?.data?.message || "Error adding to cart");
      }
    }
  };
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="eco-badge">
              <Leaf className="w-4 h-4 mr-1" />
              Featured Collection
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-hero text-4xl md:text-5xl">Sustainably</span>{" "}
            <span className="text-foreground">Crafted</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every item in our collection is thoughtfully designed with the planet in mind, 
            using only eco-friendly materials without compromising on style or quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => (
            <Card key={product._id} className="group hover:shadow-nature transition-all duration-300 border-border/50">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.badge && (
                    <Badge variant="secondary" className="bg-cream text-cream-foreground">
                      {product.badge}
                    </Badge>
                  )}
                  {product.isEcoFriendly && (
                    <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/30">
                      <Leaf className="w-3 h-3 mr-1" />
                      Eco-Friendly
                    </Badge>
                  )}
                </div>

                {/* Price */}
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur rounded-lg px-3 py-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-primary">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-accent-foreground font-medium">
                        {product.category}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-sm text-muted-foreground">({product.reviews})</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {product.name}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <Button 
                    variant="nature" 
                    className="w-full group"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" onClick={() => navigate("/products") }>
            View All Products
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;