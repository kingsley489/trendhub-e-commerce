import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', image: 'https://picsum.photos/id/1/400/400', color: 'bg-gray-900', textColor: 'text-white' },
  { id: '2', name: 'Fashion', slug: 'fashion', image: 'https://picsum.photos/id/2/400/400', color: 'bg-blue-100', textColor: 'text-blue-900' },
  { id: '3', name: 'Home & Furniture', slug: 'furniture', image: 'https://picsum.photos/id/3/400/400', color: 'bg-white', textColor: 'text-gray-900' },
  { id: '4', name: 'Grocery', slug: 'grocery', image: 'https://picsum.photos/id/4/400/400', color: 'bg-yellow-400', textColor: 'text-yellow-900' },
  { id: '5', name: 'Sports', slug: 'sports', image: 'https://picsum.photos/id/5/400/400', color: 'bg-green-100', textColor: 'text-green-900' },
  { id: '6', name: 'Books', slug: 'books', image: 'https://picsum.photos/id/24/400/400', color: 'bg-red-50', textColor: 'text-red-900' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 101,
    name: "Wireless Noise Cancelling Headphones",
    price: 299.99,
    category: "electronics",
    image: "https://picsum.photos/id/1/600/600",
    description: "Experience world-class silence with our premium noise-cancelling headphones. 30-hour battery life.",
    rating: 4.8,
    reviews: 1240,
    tags: ["audio", "wireless", "gadget"]
  },
  {
    id: 102,
    name: "Minimalist Blue Backpack",
    price: 45.00,
    category: "fashion",
    image: "https://picsum.photos/id/20/600/600",
    description: "A durable, water-resistant backpack perfect for school or travel. Features multiple compartments.",
    rating: 4.5,
    reviews: 85,
    tags: ["bag", "travel", "school"]
  },
  {
    id: 103,
    name: "Modern Bedside Lamp",
    price: 89.50,
    category: "furniture",
    image: "https://picsum.photos/id/36/600/600",
    description: "Sleek wooden design with warm LED lighting. Perfect for reading and ambient light.",
    rating: 4.7,
    reviews: 210,
    tags: ["lighting", "home", "decor"]
  },
  {
    id: 104,
    name: "Organic Fresh Basket",
    price: 32.00,
    category: "grocery",
    image: "https://picsum.photos/id/48/600/600",
    description: "A selection of seasonal organic fruits and vegetables sourced directly from local farmers.",
    rating: 4.9,
    reviews: 530,
    tags: ["food", "organic", "healthy"]
  },
  {
    id: 105,
    name: "Pro DSLR Camera",
    price: 1250.00,
    category: "electronics",
    image: "https://picsum.photos/id/50/600/600",
    description: "Capture stunning 4K video and high-resolution photos with this professional-grade DSLR.",
    rating: 4.9,
    reviews: 89,
    tags: ["photo", "tech", "expensive"]
  },
  {
    id: 106,
    name: "Running Sneakers",
    price: 120.00,
    category: "sports",
    image: "https://picsum.photos/id/60/600/600",
    description: "Lightweight, breathable, and designed for speed. The ultimate running companion.",
    rating: 4.6,
    reviews: 342,
    tags: ["shoes", "fitness", "running"]
  },
  {
    id: 107,
    name: "Hardcover Novel Collection",
    price: 55.00,
    category: "books",
    image: "https://picsum.photos/id/70/600/600",
    description: "A curated collection of award-winning mystery novels. Hardcover edition.",
    rating: 4.8,
    reviews: 67,
    tags: ["reading", "mystery", "hobby"]
  },
  {
    id: 108,
    name: "Smart Watch Series 5",
    price: 399.00,
    category: "electronics",
    image: "https://picsum.photos/id/80/600/600",
    description: "Track your fitness, heart rate, and sleep with the latest smart watch technology.",
    rating: 4.7,
    reviews: 990,
    tags: ["wearable", "tech", "fitness"]
  },
  {
    id: 109,
    name: "Denim Jacket",
    price: 75.00,
    category: "fashion",
    image: "https://picsum.photos/id/90/600/600",
    description: "Classic vintage style denim jacket. Fits true to size.",
    rating: 4.4,
    reviews: 112,
    tags: ["clothing", "outerwear", "style"]
  }
];