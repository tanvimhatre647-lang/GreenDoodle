import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cartAPI } from "@/lib/api";

type CartItem = {
  _id: string;
  product: {
    _id: string;
    name: string;
    price: string;
  };
  quantity: number;
};

type Cart = {
  _id: string;
  items: CartItem[];
};

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState<Cart | null>(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await cartAPI.getCart();
        setCart(response.data.cart);
      } catch (error: any) {
        if (error.response?.status === 401) {
          alert("Please login first");
          navigate("/auth");
        } else {
          console.error("Error fetching cart:", error);
        }
      }
    };

    fetchCart();
  }, [navigate]);

  const clearCart = async () => {
    try {
      await cartAPI.clearCart();
      setCart(null);
    } catch (error: any) {
      alert(error.response?.data?.message || "Error clearing cart");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background border-b border-border py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Your Bag</h1>
          <Button variant="ghost" onClick={() => navigate("/")}>Continue Shopping</Button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-10">
        {!cart || cart.items.length === 0 ? (
          <div className="text-center text-muted-foreground">Your cart is empty.</div>
        ) : (
          <div className="space-y-4">
            {cart.items.map((item) => (
              <div key={item._id} className="p-4 border rounded-lg flex justify-between items-center">
                <div>
                  <div className="font-semibold">{item.product.name}</div>
                  <div className="text-sm text-muted-foreground">{item.quantity} x {item.product.price}</div>
                </div>
                <div className="font-bold">{item.product.price}</div>
              </div>
            ))}
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={clearCart}>Clear Bag</Button>
              <Button onClick={() => alert("Checkout flow not implemented yet")}>Checkout</Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
