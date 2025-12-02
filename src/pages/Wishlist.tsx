import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Wishlist = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6 animate-fade-in">
          <div className="w-32 h-32 mx-auto bg-muted rounded-full flex items-center justify-center">
            <Heart className="h-16 w-16 text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-bold">Your Wishlist</h1>
          <p className="text-muted-foreground">
            Save your favorite products here for easy access later!
          </p>
          <Link to="/products">
            <Button size="lg" className="transition-smooth hover:scale-105">
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Wishlist;
