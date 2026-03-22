export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  reviews: number;
  isEcoFriendly: boolean;
  description: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Eco Stationery Bundle",
    category: "Stationery",
    price: "₹2738",
    originalPrice: "₹3735",
    image: "https://m.media-amazon.com/images/I/812dlDRaFQL.jpg",
    rating: 4.9,
    reviews: 124,
    isEcoFriendly: true,
    description: "Complete set of recycled paper notebooks, bamboo pens, and eco-friendly accessories.",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Sustainable Desk Decor",
    category: "Decor",
    price: "₹2366",
    image: "https://images.openai.com/static-rsc-3/t4UTovg05kqphESdAmfw7r0u9ns5NkQFWDheTQ3c-8ypKjzJ_Mrp-cggQxv6ti0VjZhC4hwoSDKVEEuVU_rmZt7-NKwjpXX5e2gFjEQ2uVI?purpose=fullsize&v=1",
    rating: 4.8,
    reviews: 89,
    isEcoFriendly: true,
    description: "Beautiful bamboo organizers and natural planters to brighten your workspace.",
    badge: "New",
  },
  {
    id: 3,
    name: "Recycled Paper Collection",
    category: "Stationery",
    price: "₹1660",
    image: "https://www.rescript.in/cdn/shop/files/Mood_SustainableKit_13502.jpg?v=1754046096",
    rating: 4.7,
    reviews: 156,
    isEcoFriendly: true,
    description: "Premium recycled paper notebooks with artistic hand-drawn covers.",
    badge: "Eco Choice",
  },
];
