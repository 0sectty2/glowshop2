import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { ArrowRight, Sparkles, Truck, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-peach via-cream to-pink overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="h-4 w-4 text-primary" />
              New Arrivals Available Now
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Discover Your
              <span className="block text-primary mt-2">Natural Glow</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Premium makeup and skincare products curated for your beauty routine. Free delivery on all orders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/products">
                <Button size="lg" className="text-lg px-8 transition-smooth hover:scale-105">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/products?category=Skin Care">
                <Button size="lg" variant="outline" className="text-lg px-8 transition-smooth hover:scale-105">
                  Explore Skincare
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </section>

      {/* Features */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: "Free Delivery", desc: "On all orders" },
              { icon: Shield, title: "Authentic Products", desc: "100% genuine" },
              { icon: Sparkles, title: "Cash on Delivery", desc: "Pay when you receive" }
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground text-lg">Handpicked favorites for your beauty routine</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product, i) => (
              <div key={product.id} style={{ animationDelay: `${i * 100}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/products">
              <Button size="lg" variant="outline" className="transition-smooth hover:scale-105">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg">Find exactly what you need</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Face", "Eyes", "Lips", "Skin Care"].map((category, i) => (
              <Link key={category} to={`/products?category=${category}`}>
                <div
                  className="bg-card rounded-3xl p-8 text-center hover:shadow-soft transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-scale-in"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="text-5xl mb-4">
                    {category === "Face" && "✨"}
                    {category === "Eyes" && "👁️"}
                    {category === "Lips" && "💋"}
                    {category === "Skin Care" && "🧴"}
                  </div>
                  <h3 className="font-semibold text-lg">{category}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
