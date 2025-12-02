import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "@/lib/cart";
import { useRatings } from "@/lib/ratings";
import { toast } from "sonner";
import { ShoppingCart, Heart, ArrowLeft, Check } from "lucide-react";
import { useState } from "react";
import { RatingStars } from "@/components/RatingStars";
import { ProductReviews } from "@/components/ProductReviews";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { getProductRating } = useRatings();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => navigate("/products")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </div>
      </Layout>
    );
  }

  const { average, count } = getProductRating(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    toast.success(`${quantity} × ${product.name} added to cart!`);
  };

  const handleToggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 animate-fade-in"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid md:grid-cols-2 gap-12 animate-fade-in">
          {/* Product Image */}
          <div className={`${product.bgColor} rounded-3xl aspect-square flex items-center justify-center p-12 shadow-soft`}>
            <div className="w-full h-full bg-white/30 rounded-2xl flex items-center justify-center">
              <div className="text-9xl">💄</div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                {product.brand}
              </p>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              
              {/* Rating Summary */}
              <div className="flex items-center gap-3 mb-4">
                <RatingStars rating={average} size="md" />
                <span className="text-muted-foreground">
                  {average > 0 ? `${average} (${count} reviews)` : 'No reviews yet'}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl font-bold text-primary">
                  ${product.price.toFixed(2)}
                </span>
                {product.inStock && (
                  <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                    <Check className="h-4 w-4" />
                    In Stock
                  </span>
                )}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="font-semibold mb-2">Category</h3>
              <span className="inline-block bg-muted px-4 py-2 rounded-full text-sm">
                {product.category}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="border-t border-border pt-6">
              <h3 className="font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-6">
              <Button
                size="lg"
                onClick={handleAddToCart}
                className="flex-1 text-lg transition-smooth hover:scale-105"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleToggleWishlist}
                className={`transition-smooth hover:scale-105 ${isWishlisted ? 'bg-primary/10' : ''}`}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-primary text-primary' : ''}`} />
              </Button>
            </div>

            {/* Delivery Info */}
            <div className="bg-muted/50 rounded-2xl p-6 space-y-3">
              <h3 className="font-semibold">Delivery Information</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>✓ Free delivery on all orders</p>
                <p>✓ Cash on Delivery available</p>
                <p>✓ Estimated delivery: 3-5 business days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <ProductReviews productId={product.id} />
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
