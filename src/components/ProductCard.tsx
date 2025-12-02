import { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useRatings } from "@/lib/ratings";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { useState } from "react";
import { RatingStars } from "./RatingStars";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  const { getProductRating } = useRatings();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { average, count } = getProductRating(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <Link to={`/product/${product.id}`}>
      <Card className="group overflow-hidden border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 animate-fade-in">
        <div className={`${product.bgColor} aspect-square relative flex items-center justify-center p-8`}>
          <div className="w-full h-full bg-white/30 rounded-2xl flex items-center justify-center">
            <div className="text-4xl">💄</div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-white/80 hover:bg-white transition-smooth"
            onClick={handleToggleWishlist}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-primary text-primary' : ''}`} />
          </Button>
        </div>
        <div className="p-4 space-y-3">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
            <h3 className="font-semibold text-lg mt-1 group-hover:text-primary transition-smooth line-clamp-1">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <RatingStars rating={average} size="sm" />
            {count > 0 && <span className="text-xs text-muted-foreground">({count})</span>}
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-2xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="transition-smooth"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
};
