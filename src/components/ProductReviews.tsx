import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/lib/auth";
import { useRatings, Review } from "@/lib/ratings";
import { RatingStars } from "./RatingStars";
import { toast } from "sonner";
import { ThumbsUp, User, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductReviewsProps {
  productId: string;
}

export const ProductReviews = ({ productId }: ProductReviewsProps) => {
  const { user, isAuthenticated } = useAuth();
  const { getProductReviews, getProductRating, addReview, markHelpful } = useRatings();
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const reviews = getProductReviews(productId);
  const { average, count } = getProductRating(productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a review");
      return;
    }

    addReview({
      productId,
      userId: user?.id || 'guest',
      userName: user?.name || 'Guest',
      rating,
      comment: comment.trim(),
    });

    toast.success("Review submitted successfully!");
    setShowForm(false);
    setRating(0);
    setComment("");
  };

  const handleHelpful = (reviewId: string) => {
    markHelpful(reviewId);
    toast.success("Thanks for your feedback!");
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="bg-card rounded-2xl p-6 shadow-soft">
        <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>
        
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-5xl font-bold text-primary">{average || '0'}</p>
            <RatingStars rating={average} size="md" />
            <p className="text-sm text-muted-foreground mt-1">{count} reviews</p>
          </div>
          
          <div className="flex-1">
            {isAuthenticated ? (
              <Button
                onClick={() => setShowForm(!showForm)}
                className="w-full md:w-auto rounded-xl"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Write a Review
              </Button>
            ) : (
              <Link to="/login" state={{ from: window.location.pathname }}>
                <Button className="w-full md:w-auto rounded-xl">
                  Sign in to Review
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Review Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="mt-6 pt-6 border-t border-border space-y-4 animate-fade-in">
            <div>
              <label className="block text-sm font-medium mb-2">Your Rating</label>
              <RatingStars
                rating={rating}
                size="lg"
                interactive
                onRatingChange={setRating}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Your Review</label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this product..."
                rows={4}
                className="rounded-xl"
              />
            </div>
            
            <div className="flex gap-3">
              <Button type="submit" className="rounded-xl">Submit Review</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="rounded-xl">
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review, i) => (
            <ReviewCard 
              key={review.id} 
              review={review} 
              onHelpful={handleHelpful}
              style={{ animationDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-2xl p-8 text-center">
          <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
        </div>
      )}
    </div>
  );
};

interface ReviewCardProps {
  review: Review;
  onHelpful: (id: string) => void;
  style?: React.CSSProperties;
}

const ReviewCard = ({ review, onHelpful, style }: ReviewCardProps) => {
  const [hasVoted, setHasVoted] = useState(false);

  const handleHelpfulClick = () => {
    if (!hasVoted) {
      onHelpful(review.id);
      setHasVoted(true);
    }
  };

  return (
    <div className="bg-card rounded-2xl p-5 animate-fade-in" style={style}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <User className="h-5 w-5 text-primary" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <p className="font-semibold">{review.userName}</p>
            <p className="text-sm text-muted-foreground">
              {new Date(review.createdAt).toLocaleDateString()}
            </p>
          </div>
          
          <RatingStars rating={review.rating} size="sm" />
          
          <p className="mt-3 text-muted-foreground leading-relaxed">
            {review.comment}
          </p>
          
          <button
            onClick={handleHelpfulClick}
            disabled={hasVoted}
            className={`mt-3 flex items-center gap-2 text-sm transition-colors ${
              hasVoted ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <ThumbsUp className={`h-4 w-4 ${hasVoted ? 'fill-primary' : ''}`} />
            Helpful ({review.helpful + (hasVoted ? 1 : 0)})
          </button>
        </div>
      </div>
    </div>
  );
};
