import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
}

interface RatingsState {
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'helpful'>) => void;
  getProductReviews: (productId: string) => Review[];
  getProductRating: (productId: string) => { average: number; count: number };
  markHelpful: (reviewId: string) => void;
}

// Sample reviews for demo
const sampleReviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: 'demo1',
    userName: 'Sarah M.',
    rating: 5,
    comment: 'Amazing foundation! Perfect coverage and lasts all day. The shade match was perfect for my skin tone.',
    createdAt: '2024-11-15T10:30:00Z',
    helpful: 12,
  },
  {
    id: '2',
    productId: '1',
    userId: 'demo2',
    userName: 'Emily R.',
    rating: 4,
    comment: 'Great product overall. A bit pricey but worth it for the quality. Would recommend!',
    createdAt: '2024-11-10T14:20:00Z',
    helpful: 8,
  },
  {
    id: '3',
    productId: '2',
    userId: 'demo3',
    userName: 'Jessica L.',
    rating: 5,
    comment: 'Best mascara I have ever used! No clumps and the volume is incredible.',
    createdAt: '2024-11-08T09:15:00Z',
    helpful: 15,
  },
  {
    id: '4',
    productId: '3',
    userId: 'demo4',
    userName: 'Amanda K.',
    rating: 4,
    comment: 'Love the color payoff! Stays on all day without feathering.',
    createdAt: '2024-11-05T16:45:00Z',
    helpful: 6,
  },
];

export const useRatings = create<RatingsState>()(
  persist(
    (set, get) => ({
      reviews: sampleReviews,

      addReview: (review) => {
        const newReview: Review = {
          ...review,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
          helpful: 0,
        };
        set({ reviews: [newReview, ...get().reviews] });
      },

      getProductReviews: (productId: string) => {
        return get().reviews.filter(r => r.productId === productId);
      },

      getProductRating: (productId: string) => {
        const productReviews = get().reviews.filter(r => r.productId === productId);
        if (productReviews.length === 0) {
          return { average: 0, count: 0 };
        }
        const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
        return {
          average: Math.round((sum / productReviews.length) * 10) / 10,
          count: productReviews.length,
        };
      },

      markHelpful: (reviewId: string) => {
        set({
          reviews: get().reviews.map(r =>
            r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
          ),
        });
      },
    }),
    {
      name: 'ratings-storage',
    }
  )
);
