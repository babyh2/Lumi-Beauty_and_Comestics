"use client";

import { useRouter } from "next/navigation";
import { showToast } from "@/components/common/Toast";
import { useCartStore, lineIdFor } from "@/store/cartStore";
import { useRequireAuth } from "@/hooks/useRequireAuth";

export interface CartActionItem {
  productId: string;
  brand: string;
  name: string;
  price: number;
  shade: string;
  hex: string;
  image?: string;
}

/**
 * Single source of truth for "add this to the cart" — used directly by
 * AddToCartButton (card-level quick add) and by the product page's options
 * modal, so both paths gate on auth, set the checkout selection, and toast the
 * same way.
 */
export function useCartAction() {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const setCheckoutSelection = useCartStore((s) => s.setCheckoutSelection);
  const requireAuth = useRequireAuth();

  return (
    item: CartActionItem,
    qty: number,
    opts: { buyNow?: boolean; navigateTo?: string } = {}
  ) => {
    requireAuth(() => {
      addItem(item, qty);
      // Without this the checkout selection is still whatever was left behind
      // (or null = the whole cart), so "Buy now" would bill everything in it.
      if (opts.buyNow) setCheckoutSelection([lineIdFor(item.productId, item.shade)]);
      showToast(opts.buyNow ? `Checking out ${item.name}` : `Added ${item.name} to cart`);
      if (opts.navigateTo) router.push(opts.navigateTo);
    });
  };
}
