import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const OrderSuccess = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="w-32 h-32 mx-auto bg-green-100 rounded-full flex items-center justify-center animate-scale-in">
            <CheckCircle className="h-20 w-20 text-green-600" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">Order Placed Successfully!</h1>
            <p className="text-xl text-muted-foreground">
              Thank you for your order. We'll contact you shortly to confirm your delivery details.
            </p>
          </div>

          <div className="bg-muted/50 rounded-2xl p-8 space-y-4">
            <h3 className="font-semibold text-lg">What's Next?</h3>
            <div className="space-y-3 text-muted-foreground">
              <p>✓ We'll call you to confirm your order</p>
              <p>✓ Your order will be prepared and shipped</p>
              <p>✓ Pay cash when you receive your order</p>
              <p>✓ Estimated delivery: 3-5 business days</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/products">
              <Button size="lg" className="transition-smooth hover:scale-105">
                Continue Shopping
              </Button>
            </Link>
            <Link to="/">
              <Button size="lg" variant="outline" className="transition-smooth hover:scale-105">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderSuccess;
