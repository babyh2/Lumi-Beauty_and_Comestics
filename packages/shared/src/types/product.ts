export interface ProductColor {
  hex: string;
  name: string;
}

export interface Product {
  id: string;
  brand: string;
  brandSlug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  rating: number | null;
  category: string;
  productType: string;
  productTypeSlug: string;
  image: string;
  thumbnail: string;
  colors: ProductColor[];
  shadeFamilies: string[];
  description: string;
  tags: string[];
  inStock: number;
}

export interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}
