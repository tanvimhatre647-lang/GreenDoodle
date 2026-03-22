import { useMemo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Leaf, ShoppingBag } from "lucide-react";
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

const Products = () => {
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

  const productList = useMemo(() => products, [products]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background border-b border-border py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">All Products</h1>
          <Button variant="ghost" onClick={() => navigate("/")}>Home</Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productList.map((product) => (
            <Card key={product._id} className="hover:shadow-nature transition-all duration-300">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.badge && (
                    <Badge variant="secondary" className="bg-cream text-cream-foreground">
                      {product.badge}
                    </Badge>
                  )}
                </div>
              </div>
              <CardContent className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">{product.category}</span>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                </div>
                <h2 className="text-xl font-semibold">{product.name}</h2>
                <p className="text-muted-foreground text-sm">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{product.price}</span>
                  <Button onClick={() => addToCart(product)}>
                    <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;
