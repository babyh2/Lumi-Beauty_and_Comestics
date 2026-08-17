// App constants

export const APP_NAME = "Lumi Beauty & Cosmetics";
export const APP_DESCRIPTION =
  "Discover your perfect look with our curated collection of makeup and cosmetics";

// Product types
export const PRODUCT_TYPES = [
  "foundation",
  "lipstick",
  "eyeliner",
  "mascara",
  "eyeshadow",
  "blush",
  "bronzer",
  "nail polish",
  "eyebrow",
  "lip liner",
] as const;

// Sort options
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Popular" },
] as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 24;
export const DEFAULT_PAGE = 1;

// Order statuses
export const ORDER_STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  rejected: "Rejected",
} as const;

// Rating stars
export const RATING_OPTIONS = [1, 2, 3, 4, 5] as const;

// Filter limits
export const MIN_PRICE = 0;
export const MAX_PRICE = 100;

// Color groups for filtering
export const COLOR_GROUPS = {
  red: ["#FF0000", "#DC143C", "#8B0000", "#CD5C5C"],
  pink: ["#FFC0CB", "#FF69B4", "#FF1493", "#C71585"],
  nude: ["#F5DEB3", "#DEB887", "#D2B48C", "#BC8F8F"],
  orange: ["#FFA500", "#FF8C00", "#FF7F50", "#FF6347"],
  brown: ["#A52A2A", "#8B4513", "#654321", "#5C4033"],
  purple: ["#800080", "#9370DB", "#BA55D3", "#8B008B"],
} as const;

// Cart
export const CART_STORAGE_KEY = "lumi_cart";
export const MAX_CART_ITEMS = 50;

// Session
export const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

// API endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: "/api/auth/login",
  REGISTER: "/api/auth/register",
  LOGOUT: "/api/auth/logout",
  VERIFY_EMAIL: "/api/auth/verify-email",
  FORGOT_PASSWORD: "/api/auth/forgot-password",
  RESET_PASSWORD: "/api/auth/reset-password",

  // Products
  PRODUCTS: "/store/products",
  PRODUCT_DETAIL: (id: string) => `/store/products/${id}`,
  PRODUCT_SEARCH: "/api/products/search",
  PRODUCT_FILTERS: "/api/products/filters",
  FEATURED_PRODUCTS: "/api/products/featured",

  // Cart
  CART: "/store/carts",
  CART_LINE_ITEMS: (id: string) => `/store/carts/${id}/line-items`,

  // Orders
  ORDERS: "/store/orders",
  ORDER_DETAIL: (id: string) => `/store/orders/${id}`,
  CUSTOMER_ORDERS: "/api/customers/me/orders",

  // Reviews
  PRODUCT_REVIEWS: (id: string) => `/api/products/${id}/reviews`,

  // Chatbot
  CHATBOT_QUERY: "/api/chatbot/query",
} as const;
