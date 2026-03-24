import { LucideIcon } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: "Clothing" | "Rings" | "Necklaces" | "Accessories";
  description: string;
  features: string[];
  stock: number;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
