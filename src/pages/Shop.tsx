import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Leaf, ShoppingBag } from "lucide-react";
import { allProducts } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Shop = () => {
  const { addToCart } = useCart();

  const handleAddToCart = (product: (typeof allProducts)[0]) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-hero text-4xl md:text-5xl">All</span>{" "}
              <span className="text-foreground">Products</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse our full collection of sustainably crafted stationery and decor.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-nature transition-all duration-300 border-border/50">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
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
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur rounded-lg px-3 py-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-primary">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-accent-foreground font-medium">{product.category}</span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{product.rating}</span>
                          <span className="text-sm text-muted-foreground">({product.reviews})</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{product.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
                    </div>
                    <Button variant="nature" className="w-full" onClick={() => handleAddToCart(product)}>
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
