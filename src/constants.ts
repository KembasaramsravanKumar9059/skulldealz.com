import { Product, Review } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Death's Head Signet Ring",
    price: 89,
    originalPrice: 120,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    category: "Rings",
    description: "Hand-crafted sterling silver ring featuring a detailed anatomical skull. A symbol of mortality and power.",
    features: ["925 Sterling Silver", "Hand-polished finish", "Lifetime warranty"],
    stock: 12
  },
  {
    id: "2",
    name: "Midnight Reaper Hoodie",
    price: 65,
    rating: 4.8,
    reviews: 85,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
    category: "Clothing",
    description: "Heavyweight cotton hoodie with high-density skull print on the back. Streetwear essential.",
    features: ["100% Organic Cotton", "Oversized fit", "Durable screen print"],
    stock: 45
  },
  {
    id: "3",
    name: "Gothic Spine Necklace",
    price: 45,
    originalPrice: 60,
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    category: "Necklaces",
    description: "Intricate spine-link chain with a small skull pendant. Edgy and sophisticated.",
    features: ["Stainless Steel", "Adjustable length", "Tarnish resistant"],
    stock: 8
  },
  {
    id: "4",
    name: "Obsidian Skull Decor",
    price: 110,
    rating: 5.0,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    description: "Life-sized skull carved from genuine obsidian. A powerful center-piece for any dark interior.",
    features: ["Natural Obsidian", "Hand-carved", "Unique patterns"],
    stock: 3
  },
  {
    id: "5",
    name: "Biker's Grin Leather Jacket",
    price: 299,
    originalPrice: 350,
    rating: 4.9,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
    category: "Clothing",
    description: "Premium cowhide leather jacket with embossed skull details. Built for the road.",
    features: ["Genuine Leather", "Quilted lining", "Armor pockets"],
    stock: 15
  },
  {
    id: "6",
    name: "Raven Skull Earring",
    price: 25,
    rating: 4.6,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    description: "Single raven skull stud earring. Minimalist dark aesthetic.",
    features: ["Hypoallergenic", "Detailed casting", "Secure backing"],
    stock: 88
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    user: "Marcus V.",
    rating: 5,
    comment: "The detail on the signet ring is insane. Feels heavy and premium. Definitely worth the price.",
    date: "2 days ago"
  },
  {
    id: "r2",
    user: "Sarah K.",
    rating: 5,
    comment: "Fast shipping and the packaging was super cool. The hoodie fits perfectly.",
    date: "1 week ago"
  },
  {
    id: "r3",
    user: "Jaxson D.",
    rating: 4,
    comment: "Great quality, but the necklace was a bit shorter than I expected. Still looks dope though.",
    date: "3 days ago"
  }
];
