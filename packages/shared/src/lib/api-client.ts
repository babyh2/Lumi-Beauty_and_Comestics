// API Client for connecting frontend to backend
// Base URL from environment variable

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9000';
const MEDUSA_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY;

// Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface StorefrontCustomer {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  metadata?: Record<string, unknown> | null;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  handle: string;
  thumbnail: string;
  description: string;
  price: number;
  currency: string;
  rating: number | null;
  brand: string;
  product_type: string;
  category: string;
  tags: string[];
  colors: Array<{ hex: string; name: string }>;
  images?: Array<{ url: string }>;
  compare_at_price?: number;
  discount_percent?: number;
  variant_id: string;
}

export interface StorefrontCartLine {
  id: string;
  variant_id: string;
  product_id: string;
  title: string;
  subtitle: string | null;
  thumbnail: string | null;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface StorefrontCart {
  id: string;
  items: StorefrontCartLine[];
  subtotal: number;
  shipping_total: number;
  tax_total: number;
  total: number;
  currency_code: string;
}

export interface StorefrontOrder {
  id: string;
  display_id: number;
  status: string;
  fulfillment_status: string;
  payment_status: string;
  email: string | null;
  currency_code: string;
  subtotal: number;
  shipping_total: number;
  tax_total: number;
  total: number;
  items: StorefrontCartLine[];
  created_at: string;
}

export interface SearchQuery {
  q?: string;
  brands?: string[];
  types?: string[];
  categories?: string[];
  tags?: string[];
  price_min?: number;
  price_max?: number;
  rating_min?: number;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface SearchResult {
  products: Product[];
  count: number;
  page: number;
  limit: number;
  total_pages: number;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async fetch<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(MEDUSA_PUBLISHABLE_KEY && {
          'x-publishable-api-key': MEDUSA_PUBLISHABLE_KEY,
        }),
        ...options.headers,
      },
      credentials: 'include', // Send cookies
    };

    // Performance optimization: Cache GET requests in Next.js Data Cache for 1 hour
    if (!options.method || options.method.toUpperCase() === 'GET') {
      (config as any).next = { revalidate: 3600 };
    }

    const response = await fetch(url, config);

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // ========== Auth APIs ==========
  auth = {
    register: async (data: RegisterData) => {
      return this.fetch<{ customer: any; message: string }>(
        '/store/auth/register',
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
    },

    login: async (credentials: LoginCredentials) => {
      const { token } = await this.fetch<{ token: string }>(
        '/auth/customer/emailpass',
        {
          method: 'POST',
          body: JSON.stringify(credentials),
        }
      );

      await this.fetch<{ user: unknown }>('/auth/session', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const { customer } = await this.fetch<{ customer: StorefrontCustomer }>(
        '/store/customers/me',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return customer;
    },

    logout: async () => {
      return this.fetch<{ success: boolean }>('/auth/session', {
        method: 'DELETE',
      });
    },

    verifyEmail: async (token: string) => {
      return this.fetch<{ success: boolean; message: string }>(
        '/store/auth/verify-email',
        {
          method: 'POST',
          body: JSON.stringify({ token }),
        }
      );
    },

    resendVerification: async (email: string) => {
      return this.fetch<{ success: boolean; message: string }>(
        '/store/auth/resend-verification',
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );
    },

    forgotPassword: async (email: string) => {
      return this.fetch<{ success: boolean; message: string }>(
        '/store/auth/forgot-password',
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        }
      );
    },

    resetPassword: async (token: string, newPassword: string) => {
      return this.fetch<{ success: boolean; message: string }>(
        '/store/auth/reset-password',
        {
          method: 'POST',
          body: JSON.stringify({ token, new_password: newPassword }),
        }
      );
    },
  };

  // ========== Products APIs ==========
  products = {
    list: async (params?: { page?: number; limit?: number }) => {
      const searchParams = new URLSearchParams();
      if (params?.page) searchParams.set('page', params.page.toString());
      if (params?.limit) searchParams.set('limit', params.limit.toString());

      const query = searchParams.toString();
      return this.fetch<{ products: Product[] }>(
        `/store/products${query ? '?' + query : ''}`
      );
    },

    get: async (id: string) => {
      return this.fetch<{ product: Product }>(`/store/products/${id}`);
    },

    search: async (query: SearchQuery) => {
      const searchParams = new URLSearchParams();

      if (query.q) searchParams.set('q', query.q);
      if (query.brands) searchParams.set('brands', query.brands.join(','));
      if (query.types) searchParams.set('types', query.types.join(','));
      if (query.categories) searchParams.set('categories', query.categories.join(','));
      if (query.tags) searchParams.set('tags', query.tags.join(','));
      if (query.price_min) searchParams.set('price_min', query.price_min.toString());
      if (query.price_max) searchParams.set('price_max', query.price_max.toString());
      if (query.rating_min) searchParams.set('rating_min', query.rating_min.toString());
      if (query.sort) searchParams.set('sort', query.sort);
      if (query.page) searchParams.set('page', query.page.toString());
      if (query.limit) searchParams.set('limit', query.limit.toString());

      return this.fetch<SearchResult>(
        `/store/products/search?${searchParams.toString()}`
      );
    },

    getFeatured: async (limit?: number) => {
      const query = limit ? `?limit=${limit}` : '';
      return this.fetch<{ products: Product[]; count: number }>(
        `/store/products/featured${query}`
      );
    },

    getBestsellers: async (limit?: number) => {
      const query = limit ? `?limit=${limit}` : '';
      return this.fetch<{ products: Product[]; count: number }>(
        `/store/products/bestsellers${query}`
      );
    },

    getNewArrivals: async (limit?: number) => {
      const query = limit ? `?limit=${limit}` : '';
      return this.fetch<{ products: Product[]; count: number }>(
        `/store/products/new-arrivals${query}`
      );
    },

    getOnSale: async (limit?: number) => {
      const query = limit ? `?limit=${limit}` : '';
      return this.fetch<{ products: Product[]; count: number }>(
        `/store/products/on-sale${query}`
      );
    },

    getCrueltyFree: async (limit?: number) => {
      const query = limit ? `?limit=${limit}` : '';
      return this.fetch<{ products: Product[]; count: number }>(
        `/store/products/cruelty-free${query}`
      );
    },

    getFilters: async () => {
      return this.fetch<{
        brands: Array<{ slug: string; name: string; count: number }>;
        product_types: Array<{ slug: string; name: string; count: number }>;
        categories: Array<{ name: string; count: number }>;
        price_range: { min: number; max: number };
        tags: Array<{ name: string; count: number }>;
        colors: Array<{ hex: string; name: string; count: number }>;
        statistics?: {
          product_count: number;
          brand_count: number;
          average_rating: number;
        };
      }>('/store/products/filters');
    },

    getColors: async (productId: string) => {
      return this.fetch<{ colors: Array<{ hex_value: string; colour_name: string }> }>(
        `/store/products/${productId}/colors`
      );
    },
  };

  // ========== Cart APIs ==========
  cart = {
    create: async () => {
      return this.fetch<{ cart: StorefrontCart }>('/store/carts', {
        method: 'POST',
        body: JSON.stringify({ currency_code: 'usd' }),
      });
    },

    get: async (cartId: string) => {
      return this.fetch<{ cart: StorefrontCart }>(`/store/carts/${cartId}`);
    },

    addItem: async (cartId: string, item: { variant_id: string; quantity: number }) => {
      return this.fetch<{ cart: StorefrontCart }>(
        `/store/carts/${cartId}/line-items`,
        {
          method: 'POST',
          body: JSON.stringify(item),
        }
      );
    },

    updateItem: async (cartId: string, lineId: string, quantity: number) => {
      return this.fetch<{ cart: StorefrontCart }>(
        `/store/carts/${cartId}/line-items/${lineId}`,
        {
          method: 'POST',
          body: JSON.stringify({ quantity }),
        }
      );
    },

    removeItem: async (cartId: string, lineId: string) => {
      return this.fetch<{ cart: StorefrontCart }>(
        `/store/carts/${cartId}/line-items/${lineId}`,
        {
          method: 'DELETE',
        }
      );
    },

    complete: async (cartId: string) => {
      return this.fetch<{ order: StorefrontOrder }>(
        `/store/carts/${cartId}/complete`,
        {
          method: 'POST',
        }
      );
    },

    quickComplete: async (cartId: string, email: string = "test@example.com", customerId?: string) => {
      // 1. Update email & customer_id
      await this.fetch(`/store/carts/${cartId}`, {
        method: 'POST',
        body: JSON.stringify({
          email,
          customer_id: customerId,
          shipping_address: {
            first_name: "Test",
            last_name: "Customer",
            address_1: "123 Beauty St",
            city: "Copenhagen",
            country_code: "dk",
            postal_code: "1000",
          },
        }),
      });

      // 2. Get shipping options for cart
      const { shipping_options } = await this.fetch<{ shipping_options: any[] }>(`/store/shipping-options?cart_id=${cartId}`);
      if (shipping_options?.length) {
        // 3. Set shipping method
        await this.fetch(`/store/carts/${cartId}/shipping-methods`, {
          method: 'POST',
          body: JSON.stringify({ option_id: shipping_options[0].id }),
        });
      }

      // 4. Initiate payment collection
      const { payment_collection } = await this.fetch<{ payment_collection: any }>(`/store/payment-collections`, {
        method: 'POST',
        body: JSON.stringify({ cart_id: cartId }),
      });

      if (payment_collection) {
        // 5. Create payment session
        await this.fetch(`/store/payment-collections/${payment_collection.id}/payment-sessions`, {
          method: 'POST',
          body: JSON.stringify({ provider_id: "pp_system_default" }),
        });
      }

      // 6. Complete cart
      return this.fetch<{ order: StorefrontOrder }>(`/store/carts/${cartId}/complete`, {
        method: 'POST',
      });
    },
  };

  // ========== Customer APIs ==========
  customer = {
    getProfile: async () => {
      return this.fetch<{ customer: StorefrontCustomer }>('/store/customers/me');
    },

    updateProfile: async (data: any) => {
      return this.fetch<{ customer: StorefrontCustomer }>(
        '/store/customers/me',
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
    },

    getOrders: async (params?: { page?: number; limit?: number }) => {
      const searchParams = new URLSearchParams();
      if (params?.page) searchParams.set('offset', ((params.page - 1) * (params.limit || 20)).toString());
      if (params?.limit) searchParams.set('limit', params.limit.toString());

      const query = searchParams.toString();
      return this.fetch<{ orders: StorefrontOrder[]; count: number }>(
        `/store/orders${query ? '?' + query : ''}`
      );
    },

    getOrder: async (orderId: string) => {
      try {
        const res = await this.fetch<{ order: StorefrontOrder }>(`/store/orders/${orderId}`);
        console.log("getOrder SUCCESS:", res);
        return res;
      } catch (err) {
        console.error("getOrder ERROR:", err);
        throw err;
      }
    },
  };

  // ========== Reviews APIs ==========
  reviews = {
    list: async (productId: string, params?: { skip?: number; take?: number }) => {
      const searchParams = new URLSearchParams();
      if (params?.skip) searchParams.set('skip', params.skip.toString());
      if (params?.take) searchParams.set('take', params.take.toString());

      const query = searchParams.toString();
      return this.fetch<{ reviews: any[]; count: number }>(
        `/store/products/${productId}/reviews${query ? '?' + query : ''}`
      );
    },

    create: async (productId: string, data: { rating: number; title?: string; comment?: string; order_id: string }) => {
      return this.fetch<{ review: any }>(
        `/store/products/${productId}/reviews`,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
    },
  };

  // ========== Suggestions APIs ==========
  suggestions = {
    create: async (data: { product_name: string; brand?: string; description?: string; image_url?: string }) => {
      return this.fetch<{ suggestion: any }>(
        '/store/suggestions',
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
    },
  };

  // ========== Analytics APIs ==========
  analytics = {
    trackView: async (productId: string) => {
      return this.fetch<{ success: boolean }>(
        '/store/analytics/view',
        {
          method: 'POST',
          body: JSON.stringify({ product_id: productId }),
        }
      );
    },
  };
}

// Export singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export types
export type { ApiClient };
