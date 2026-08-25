"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  lineId: string;
  productId: string;
  brand: string;
  name: string;
  shade: string;
  hex: string;
  price: number;
  qty: number;
  image?: string;
}

export interface PlacedOrder {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  placedAt: string;
  status: string;
}

export const FREE_SHIPPING_THRESHOLD = 50;
export const FLAT_SHIPPING = 5;
export const TAX_RATE = 0.074;

/** One cart line per product + shade. Must match what `addItem` builds. */
export function lineIdFor(productId: string, shade: string) {
  return `${productId}::${shade}`;
}

/**
 * The items an order actually covers. `null` selection means "everything in the
 * cart"; a stale selection that no longer matches any line falls back to the
 * whole cart so checkout never ends up empty.
 */
export function checkoutItems(items: CartItem[], selection: string[] | null) {
  if (!selection) return items;
  const picked = items.filter((i) => selection.includes(i.lineId));
  return picked.length > 0 ? picked : items;
}

export function computeTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

interface CartState {
  items: CartItem[];
  lastOrder: PlacedOrder | null;
  /** Orders placed in this browser, newest first. */
  orders: PlacedOrder[];
  /** Line ids chosen on the cart page to carry into checkout; null means "checkout everything". */
  checkoutSelection: string[] | null;
  setCheckoutSelection: (lineIds: string[] | null) => void;
  addItem: (item: Omit<CartItem, "lineId" | "qty">, qty?: number) => void;
  removeItem: (lineId: string) => void;
  updateQty: (lineId: string, qty: number) => void;
  clear: () => void;
  /** Places an order for the given line ids (or the whole cart when omitted), removing only those items. Returns the new order id, or null when there's nothing to order. */
  placeOrder: (lineIds?: string[]) => string | null;
  cancelOrder: (id: string) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [
        { lineId: "508::Color", productId: "508", brand: "Nyx", name: "Mosaic Powder Blush Paradise", shade: "Color", hex: "#D5838E", price: 10.49, qty: 2, image: "https://s3.amazonaws.com/donovanbailey/products/api_featured_images/000/000/508/original/open-uri20171223-4-56n3x0?1514063332" },
        { lineId: "505::Haute Gold", productId: "505", brand: "Annabelle", name: "Biggy Bronzer Haute Gold", shade: "Haute Gold", hex: "#B78A77", price: 11.99, qty: 1, image: "https://s3.amazonaws.com/donovanbailey/products/api_featured_images/000/000/505/original/data?1514063332" },
        { lineId: "503::Color", productId: "503", brand: "Physicians Formula", name: "Super BB InstaReady Filter BB Bronzer", shade: "Color", hex: "#AD8C79", price: 19.99, qty: 1, image: "https://s3.amazonaws.com/donovanbailey/products/api_featured_images/000/000/503/original/open-uri20171223-4-mxlhbm?1514063331" },
      ],
      lastOrder: null,
      orders: [],
      checkoutSelection: null,
      setCheckoutSelection: (lineIds) => set({ checkoutSelection: lineIds }),
      addItem: (item, qty = 1) =>
        set((state) => {
          const lineId = lineIdFor(item.productId, item.shade);
          const existing = state.items.find((i) => i.lineId === lineId);
          if (existing) {
            return {
              items: state.items.map((i) => (i.lineId === lineId ? { ...i, qty: i.qty + qty } : i)),
            };
          }
          return { items: [...state.items, { ...item, lineId, qty }] };
        }),
      removeItem: (lineId) => set((state) => ({ items: state.items.filter((i) => i.lineId !== lineId) })),
      updateQty: (lineId, qty) =>
        set((state) => ({
          items:
            qty < 1
              ? state.items.filter((i) => i.lineId !== lineId)
              : state.items.map((i) => (i.lineId === lineId ? { ...i, qty } : i)),
        })),
      clear: () => set({ items: [] }),
      placeOrder: (lineIds) => {
        const { items, orders } = get();
        const orderItems = lineIds && lineIds.length ? items.filter((i) => lineIds.includes(i.lineId)) : items;
        if (orderItems.length === 0) return null;
        const totals = computeTotals(orderItems);
        const id = `#${Math.floor(10000 + Math.random() * 89999)}`;
        const order: PlacedOrder = {
          id,
          items: orderItems,
          ...totals,
          placedAt: new Date().toISOString(),
          status: "Order placed",
        };
        const remaining =
          lineIds && lineIds.length ? items.filter((i) => !lineIds.includes(i.lineId)) : [];
        set({ lastOrder: order, orders: [order, ...orders], items: remaining, checkoutSelection: null });
        return id;
      },
      cancelOrder: (id) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o)),
          lastOrder:
            state.lastOrder?.id === id ? { ...state.lastOrder, status: "Cancelled" } : state.lastOrder,
        })),
    }),
    { name: "lumi-cart-v3" }
  )
);
