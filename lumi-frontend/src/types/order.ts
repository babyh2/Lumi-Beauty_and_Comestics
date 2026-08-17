export interface Order {
  id: string;
  status: OrderStatus;
  customer_id: string;
  email: string;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  items: OrderItem[];
  shipping_address: Address;
  total: number;
  subtotal: number;
  shipping_total: number;
  tax_total: number;
  created_at: string;
  updated_at: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "rejected";

export type PaymentStatus =
  | "not_paid"
  | "awaiting"
  | "captured"
  | "refunded"
  | "cancelled";

export type FulfillmentStatus =
  | "not_fulfilled"
  | "partially_fulfilled"
  | "fulfilled"
  | "shipped"
  | "returned";

export interface OrderItem {
  id: string;
  title: string;
  variant_id: string;
  quantity: number;
  unit_price: number;
  total: number;
  thumbnail?: string;
  metadata?: {
    color?: string;
  };
}

export interface Address {
  first_name: string;
  last_name: string;
  phone?: string;
  address_1: string;
  address_2?: string;
  city: string;
  province?: string;
  postal_code: string;
  country_code: string;
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  from_status?: string;
  to_status: string;
  reason?: string;
  changed_by?: string;
  created_at: string;
}
