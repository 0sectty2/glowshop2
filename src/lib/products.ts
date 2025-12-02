export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  description: string;
  image: string;
  bgColor: string;
  inStock: boolean;
}

export const categories = [
  "All Products",
  "Face",
  "Eyes",
  "Lips",
  "Skin Care",
  "Tools"
];

export const products: Product[] = [
  {
    id: "1",
    name: "Hydro Boost Moisturizer",
    brand: "Neutrogena",
    price: 18.99,
    category: "Skin Care",
    description: "Lightweight gel-cream that instantly quenches dry skin and keeps it looking smooth, supple, and hydrated day after day.",
    image: "",
    bgColor: "bg-blue",
    inStock: true
  },
  {
    id: "2",
    name: "Vitamin C Face Serum",
    brand: "LAKMÉ",
    price: 24.50,
    category: "Skin Care",
    description: "Brightening serum with vitamin C to reduce dark spots and improve skin radiance.",
    image: "",
    bgColor: "bg-peach",
    inStock: true
  },
  {
    id: "3",
    name: "Absolute Hydration Serum",
    brand: "LAKMÉ",
    price: 22.99,
    category: "Skin Care",
    description: "Deep hydration serum that locks in moisture for plump, dewy skin.",
    image: "",
    bgColor: "bg-blue",
    inStock: true
  },
  {
    id: "4",
    name: "Rice Bright Foaming Cleanser",
    brand: "Foaming",
    price: 15.99,
    category: "Skin Care",
    description: "Gentle foaming cleanser with rice water to brighten and refresh your skin.",
    image: "",
    bgColor: "bg-pink",
    inStock: true
  },
  {
    id: "5",
    name: "Velvet Matte Lipstick",
    brand: "MAC",
    price: 19.00,
    category: "Lips",
    description: "Long-wearing matte lipstick with intense color payoff and comfortable wear.",
    image: "",
    bgColor: "bg-primary/20",
    inStock: true
  },
  {
    id: "6",
    name: "Precision Eyeliner",
    brand: "Maybelline",
    price: 8.99,
    category: "Eyes",
    description: "Smudge-proof liquid eyeliner with precise felt tip applicator.",
    image: "",
    bgColor: "bg-cream",
    inStock: true
  },
  {
    id: "7",
    name: "Glow Foundation",
    brand: "Fenty Beauty",
    price: 35.00,
    category: "Face",
    description: "Medium coverage foundation with a natural, radiant finish.",
    image: "",
    bgColor: "bg-peach",
    inStock: true
  },
  {
    id: "8",
    name: "Blush Palette",
    brand: "NARS",
    price: 42.00,
    category: "Face",
    description: "Multi-shade blush palette for a perfect flush of color.",
    image: "",
    bgColor: "bg-pink",
    inStock: true
  },
  {
    id: "9",
    name: "Mascara Volume",
    brand: "L'Oréal",
    price: 10.99,
    category: "Eyes",
    description: "Volumizing mascara for dramatic, full lashes.",
    image: "",
    bgColor: "bg-cream",
    inStock: true
  },
  {
    id: "10",
    name: "Makeup Brush Set",
    brand: "Real Techniques",
    price: 29.99,
    category: "Tools",
    description: "Professional makeup brush set with 5 essential brushes.",
    image: "",
    bgColor: "bg-blue",
    inStock: true
  },
  {
    id: "11",
    name: "Lip Gloss Shine",
    brand: "Glossier",
    price: 14.00,
    category: "Lips",
    description: "Non-sticky lip gloss with a high-shine finish.",
    image: "",
    bgColor: "bg-pink",
    inStock: true
  },
  {
    id: "12",
    name: "Setting Spray",
    brand: "Urban Decay",
    price: 33.00,
    category: "Face",
    description: "Long-lasting setting spray to keep makeup in place all day.",
    image: "",
    bgColor: "bg-blue",
    inStock: true
  }
];
