# Product Management Guide

## How to Add Products to Your Makeup E-Commerce Website

This guide explains how to add, edit, and manage products in your Glow Beauty e-commerce website.

## Product Data Structure

Products are stored in `src/lib/products.ts`. Each product has the following properties:

```typescript
{
  id: string;           // Unique identifier (e.g., "1", "2", "3")
  name: string;         // Product name
  brand: string;        // Brand name
  price: number;        // Price in dollars (e.g., 18.99)
  category: string;     // One of: "Face", "Eyes", "Lips", "Skin Care", "Tools"
  description: string;  // Product description
  image: string;        // Image URL or path (currently using emoji placeholders)
  bgColor: string;      // Background color class (e.g., "bg-blue", "bg-peach")
  inStock: boolean;     // Availability status
}
```

## Available Categories

The website supports the following product categories:
- **Face**: Foundations, powders, blushes, highlighters
- **Eyes**: Eyeshadows, eyeliners, mascaras, eyebrow products
- **Lips**: Lipsticks, lip glosses, lip liners
- **Skin Care**: Serums, moisturizers, cleansers, treatments
- **Tools**: Brushes, sponges, accessories

## Available Background Colors

Use these Tailwind CSS classes for product card backgrounds:
- `bg-blue` - Light blue (good for serums, water-based products)
- `bg-peach` - Soft peach (good for face products)
- `bg-pink` - Light pink (good for lip products)
- `bg-cream` - Cream/beige (good for tools, neutral products)
- `bg-primary/20` - Primary color with opacity (coral/orange)

## How to Add a New Product

1. **Open the products file**: Navigate to `src/lib/products.ts`

2. **Add your product** to the `products` array:

```typescript
{
  id: "13",  // Use the next available number
  name: "Glow Highlighter",
  brand: "Anastasia Beverly Hills",
  price: 28.00,
  category: "Face",
  description: "Radiant highlighter powder for a luminous glow.",
  image: "",
  bgColor: "bg-peach",
  inStock: true
}
```

3. **Save the file** - The website will automatically update!

## Example: Adding Multiple Products

```typescript
export const products: Product[] = [
  // ... existing products ...
  {
    id: "13",
    name: "Glow Highlighter",
    brand: "Anastasia Beverly Hills",
    price: 28.00,
    category: "Face",
    description: "Radiant highlighter powder for a luminous glow.",
    image: "",
    bgColor: "bg-peach",
    inStock: true
  },
  {
    id: "14",
    name: "Matte Eyeshadow Palette",
    brand: "Urban Decay",
    price: 54.00,
    category: "Eyes",
    description: "12 highly pigmented matte shades for endless eye looks.",
    image: "",
    bgColor: "bg-cream",
    inStock: true
  },
  {
    id: "15",
    name: "Nourishing Face Oil",
    brand: "The Ordinary",
    price: 12.90,
    category: "Skin Care",
    description: "Lightweight facial oil that deeply nourishes and hydrates.",
    image: "",
    bgColor: "bg-blue",
    inStock: true
  }
];
```

## How to Edit Existing Products

1. Find the product in `src/lib/products.ts` by its ID
2. Modify any property (name, price, description, etc.)
3. Save the file

Example - Changing a price:
```typescript
{
  id: "1",
  name: "Hydro Boost Moisturizer",
  brand: "Neutrogena",
  price: 21.99,  // Changed from 18.99
  // ... rest stays the same
}
```

## How to Mark Products Out of Stock

Change the `inStock` property to `false`:

```typescript
{
  id: "5",
  name: "Velvet Matte Lipstick",
  brand: "MAC",
  price: 19.00,
  category: "Lips",
  description: "Long-wearing matte lipstick...",
  image: "",
  bgColor: "bg-primary/20",
  inStock: false  // Now out of stock
}
```

## Adding Product Images

### Current Setup
Products currently use emoji placeholders (💄). To add real product images:

### Option 1: Use External URLs
```typescript
{
  id: "1",
  name: "Hydro Boost Moisturizer",
  // ... other properties
  image: "https://example.com/product-image.jpg",
}
```

### Option 2: Add Images to Project
1. Create an `images` folder in the `public` directory
2. Add your product images there
3. Reference them in the product data:

```typescript
{
  id: "1",
  name: "Hydro Boost Moisturizer",
  // ... other properties
  image: "/images/hydro-boost.jpg",
}
```

### Option 3: Use Image Generation
Ask the AI assistant to generate product images and save them to `src/assets/products/`

## Adding New Categories

To add a new product category:

1. **Update categories array** in `src/lib/products.ts`:
```typescript
export const categories = [
  "All Products",
  "Face",
  "Eyes",
  "Lips",
  "Skin Care",
  "Tools",
  "Hair Care"  // New category
];
```

2. **Add products** with the new category

## Best Practices

### Pricing
- Use decimal format: `19.99` not `19.99000`
- Keep prices reasonable and competitive

### Descriptions
- Write clear, benefit-focused descriptions
- Keep them concise (1-2 sentences)
- Highlight key features

### Product Names
- Use descriptive, searchable names
- Include product type when helpful
- Keep them concise

### IDs
- Always use unique IDs
- Use sequential numbers for simplicity
- Never reuse deleted product IDs

### Background Colors
- Match colors to product type for visual consistency
- Blue: hydrating/water-based products
- Peach: face makeup and warm-toned products
- Pink: lip products and feminine items
- Cream: tools and neutral products

## Testing Your Changes

After adding/editing products:

1. **Check the Products page** (`/products`)
   - Verify product appears in correct category
   - Test category filters

2. **Check the Home page** (`/`)
   - First 4 products appear as featured

3. **Check Product Detail page** (`/product/[id]`)
   - Click on your product
   - Verify all information displays correctly

4. **Test Cart functionality**
   - Add product to cart
   - Check quantity updates
   - Verify pricing calculations

## Troubleshooting

### Product Not Appearing?
- Check the `id` is unique
- Ensure category matches exactly (case-sensitive)
- Verify the file saved correctly

### Wrong Category?
- Category must match exactly: "Face", "Eyes", "Lips", "Skin Care", or "Tools"
- Check for typos and extra spaces

### Price Not Displaying?
- Use number format: `19.99` not `"19.99"`
- No currency symbols in the data

### Background Color Not Working?
- Use exact class names: `bg-blue`, `bg-peach`, `bg-pink`, `bg-cream`
- Tailwind classes must be complete strings (no dynamic values)

## Quick Reference

```typescript
// Minimal product template
{
  id: "X",
  name: "Product Name",
  brand: "Brand Name",
  price: 0.00,
  category: "Category",
  description: "Description here.",
  image: "",
  bgColor: "bg-blue",
  inStock: true
}
```

## Need Help?

- Check existing products for examples
- Ensure proper formatting (commas, quotes, etc.)
- Test changes in the browser
- Use browser console to check for errors

---

**Happy Selling! 💄✨**
