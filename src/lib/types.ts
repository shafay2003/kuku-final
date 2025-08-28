export interface Review {
  id: number;
  author: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  rating: number;
  reviewCount: number;
  createdAt: string;
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled';
  total: number;
  items: {
    name: string;
    image: string;
    quantity: number;
  }[];
}
