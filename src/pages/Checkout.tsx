import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Check, LogIn, Wallet } from "lucide-react";

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [useWalletBalance, setUseWalletBalance] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    notes: ""
  });

  // Pre-fill form if user is logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }));
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address || !formData.city) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate order placement
    toast.success("Order placed successfully! We'll contact you soon.");
    clearCart();
    navigate("/order-success");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  // Show login prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 max-w-md">
          <div className="bg-card rounded-3xl p-8 shadow-soft text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <LogIn className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-3">Sign In to Continue</h1>
            <p className="text-muted-foreground mb-6">
              Please sign in or create an account to complete your purchase
            </p>
            
            <div className="space-y-3">
              <Link to="/login" state={{ from: "/checkout" }}>
                <Button size="lg" className="w-full h-12 rounded-xl">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup" state={{ from: "/checkout" }}>
                <Button variant="outline" size="lg" className="w-full h-12 rounded-xl">
                  Create Account
                </Button>
              </Link>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Your cart items are saved and will be here when you return
              </p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const walletDiscount = useWalletBalance ? Math.min(user?.balance || 0, getTotalPrice()) : 0;
  const finalTotal = getTotalPrice() - walletDiscount;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 animate-fade-in">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h2 className="text-2xl font-semibold mb-6">Delivery Information</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="zipCode">Zip Code</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="notes">Order Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Any special instructions for delivery..."
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              {/* Wallet Balance Option */}
              {user && user.balance > 0 && (
                <div className="bg-card rounded-2xl p-6 shadow-card animate-fade-in">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-primary" />
                    Use Wallet Balance
                  </h2>
                  <label className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl cursor-pointer hover:bg-muted transition-colors">
                    <input
                      type="checkbox"
                      checked={useWalletBalance}
                      onChange={(e) => setUseWalletBalance(e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium">Apply wallet balance</p>
                      <p className="text-sm text-muted-foreground">
                        Available: ${user.balance.toFixed(2)}
                      </p>
                    </div>
                    {useWalletBalance && (
                      <span className="text-green-600 font-semibold">
                        -${walletDiscount.toFixed(2)}
                      </span>
                    )}
                  </label>
                </div>
              )}

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h2 className="text-2xl font-semibold mb-4">Payment Method</h2>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Check className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl p-6 shadow-soft sticky top-24 animate-scale-in">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-muted-foreground mb-2">
                    <span>Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  {useWalletBalance && walletDiscount > 0 && (
                    <div className="flex justify-between text-green-600 mb-2">
                      <span>Wallet Balance</span>
                      <span>-${walletDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground mb-4">
                    <span>Delivery</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full text-lg transition-smooth hover:scale-105"
                onClick={handleSubmit}
              >
                Place Order
              </Button>

              <div className="mt-6 p-4 bg-muted/50 rounded-xl space-y-2 text-sm text-muted-foreground">
                <p>✓ Cash on Delivery</p>
                <p>✓ Free Delivery</p>
                <p>✓ Estimated delivery: 3-5 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
