export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  discount?: number;
  category: string;
  images: string[];
  rating: number;
  reviews: Review[];
  weightOptions: { label: string; price: number }[];
  isFeatured: boolean;
  isBestSeller: boolean;
  inStock: boolean;
  createdAt: string;
}

export interface Review {
  _id: string;
  user: { name: string; image?: string };
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  weight: string;
}

export interface Order {
  _id: string;
  user: string;
  items: { product: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: 'user' | 'admin';
  wishlist: string[];
  addresses: Address[];
}
