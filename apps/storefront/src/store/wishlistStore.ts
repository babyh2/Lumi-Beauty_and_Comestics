"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  ids: string[];
  ownerId: string | null;
  isReady: boolean;
  initialize: (customerId: string | null) => void;
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  reset: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      ownerId: null,
      isReady: false,
      initialize: (customerId) => {
        if (typeof window !== "undefined") window.localStorage.removeItem("lumi-wishlist");
        if (!customerId || get().ownerId !== customerId) {
          set({ ids: [], ownerId: customerId, isReady: true });
          return;
        }
        set({ isReady: true });
      },
      toggle: (productId) => {
        if (!get().ownerId || !get().isReady) return;
        set((state) => ({
          ids: state.ids.includes(productId)
            ? state.ids.filter((id) => id !== productId)
            : [...state.ids, productId],
        }));
      },
      remove: (productId) => set((state) => ({ ids: state.ids.filter((id) => id !== productId) })),
      reset: () => set({ ids: [], ownerId: null, isReady: true }),
    }),
    {
      name: "lumi-wishlist-v2",
      partialize: (state) => ({ ids: state.ids, ownerId: state.ownerId }),
    }
  )
);
