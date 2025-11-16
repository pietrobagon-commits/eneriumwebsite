// Product Types
export type ProductLine = "performance" | "daily" | "longevity";

export type ProductFormat = "polvere" | "capsule" | "liquido";

export interface ProductVariant {
  id: string;
  flavor?: string;
  size?: string;
  format?: ProductFormat;
  price: number;
  originalPrice?: number;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  line: ProductLine;
  category: string;
  objectives: string[];
  ingredients: Ingredient[];
  nutritionalInfo: NutritionalInfo;
  usage: Usage;
  variants: ProductVariant[];
  images: string[];
  videoUrl?: string;
  rating: number;
  reviewCount: number;
  isBestSeller: boolean;
  isNew: boolean;
  isLimited: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Ingredient {
  name: string;
  amount: string;
  isPatented: boolean;
  description?: string;
}

export interface NutritionalInfo {
  servingSize: string;
  servingsPerContainer: number;
  nutrients: Nutrient[];
}

export interface Nutrient {
  name: string;
  amount: string;
  dailyValue?: string;
}

export interface Usage {
  dosage: string;
  timing: string;
  recommendations: string[];
  stackWith?: string[];
}

// Cart Types
export interface CartItem {
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  image: string;
  price: number;
  quantity: number;
  line: ProductLine;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
}

// Order Types
export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  shippingAddress: Address;
  billingAddress?: Address;
  paymentMethod: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Address {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  company?: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  createdAt: string;
  loyaltyPoints: number;
  referralCode: string;
}

// Review Types
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  helpful: number;
  createdAt: string;
}

// Wishlist Types
export interface WishlistItem {
  productId: string;
  addedAt: string;
}

// Discount Code Types
export interface DiscountCode {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minPurchase?: number;
  maxDiscount?: number;
  expiresAt?: string;
  usageLimit?: number;
  usageCount: number;
}

// Filter Types
export interface ProductFilters {
  lines?: ProductLine[];
  objectives?: string[];
  formats?: ProductFormat[];
  priceRange?: [number, number];
  ingredients?: string[];
  sortBy?: "popular" | "price-asc" | "price-desc" | "newest" | "rating";
}

// Blog Types
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  authorImage?: string;
  coverImage: string;
  publishedAt: string;
  readTime: number;
}

// Certification Types
export interface Certification {
  name: string;
  icon: string;
  description: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
  rating: number;
}

// FAQ Types
export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}
