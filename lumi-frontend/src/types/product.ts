export interface Product {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  handle: string;
  thumbnail: string;
  status: "published" | "draft";
  metadata: ProductMetadata;
  variants: ProductVariant[];
  colors?: ProductColor[];
  created_at: string;
  updated_at: string;
}

export interface ProductMetadata {
  brand: string;
  product_type: string;
  category?: string;
  tag_list: string[];
  original_id?: number;
  website_link?: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  prices: ProductPrice[];
  inventory_quantity: number;
  manage_inventory: boolean;
}

export interface ProductPrice {
  amount: number;
  currency_code: string;
}

export interface ProductColor {
  id: string;
  hex_value: string;
  colour_name: string;
  variant_id?: string;
}

export interface ProductReview {
  id: string;
  product_id: string;
  customer_id: string;
  rating: number;
  title?: string;
  comment?: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export interface ProductFilters {
  brand?: string[];
  product_type?: string[];
  category?: string[];
  price_min?: number;
  price_max?: number;
  rating_min?: number;
  tags?: string[];
  colors?: string[];
  sort?: "newest" | "price_low" | "price_high" | "rating" | "popular";
  page?: number;
  limit?: number;
}
