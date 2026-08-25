"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageBack from "@/components/layout/PageBack";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import Button from "@/components/common/Button";
import { formatPrice } from "@/lib/format";
import { useCartStore, computeTotals } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import { useRequireAuth } from "@/hooks/useRequireAuth";

export default function CartPage() {
  const router = useRouter();
  const requireAuth = useRequireAuth();
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const setCheckoutSelection = useCartStore((s) => s.setCheckoutSelection);
  const { shipping: fullShipping } = computeTotals(items);

  const [selected, setSelected] = useState<Set<string>>(() => new Set(items.map((i) => i.lineId)));

  // New items default to selected; items removed from the cart drop out on their own.
  useEffect(() => {
    setSelected((prev) => {
      const next = new Set(prev);
      let changed = false;
      for (const i of items) {
        if (!next.has(i.lineId)) {
          next.add(i.lineId);
          changed = true;
        }
      }
      for (const id of next) {
        if (!items.some((i) => i.lineId === id)) {
          next.delete(id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [items]);

  const toggleItem = (lineId: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(lineId)) next.delete(lineId);
      else next.add(lineId);
      return next;
    });

  const allSelected = items.length > 0 && items.every((i) => selected.has(i.lineId));
  const toggleSelectAll = () => setSelected(allSelected ? new Set() : new Set(items.map((i) => i.lineId)));

  const selectedItems = items.filter((i) => selected.has(i.lineId));
  const { subtotal, shipping, tax, total } = computeTotals(selectedItems);

  if (!hydrated) {
    return <div className="min-h-[60vh] bg-white" />;
  }

  if (items.length === 0) {
    return (
      <div className="bg-white px-6 py-24 text-center sm:px-10">
        <h1 className="mb-3 text-3xl font-extrabold text-[#1A1013]">Your cart is empty</h1>
        <p className="mb-8 text-[#7C6670]">Find something you&apos;ll love and it&apos;ll show up here.</p>
        <Button href="/products" variant="primary" size="lg">
          Shop all products
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white px-6 pb-[90px] pt-6 sm:px-10 sm:pt-10">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-1.5 flex items-center gap-2 sm:mb-2 md:block">
          <PageBack href="/products" label="Continue shopping" />
          <h1 className="text-[26px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:text-[38px]">
            Shopping cart
          </h1>
        </div>
        <p className="mb-6 text-[13px] font-medium text-[#7C6670] sm:mb-[34px] sm:text-[15px]">
          {items.length} items · {fullShipping === 0 ? "Free shipping unlocked" : "Free shipping unlocked at $50"}
        </p>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_372px]">
          <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7]">
            <div className="flex items-center gap-3.5 border-b border-[#F6EDEF] bg-[#FDF7F8] p-[16px_24px]">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
                className="h-[19px] w-[19px] accent-[#E0356F]"
              />
              <span className="text-sm font-bold text-[#1A1013]">Select all ({items.length} items)</span>
            </div>
            {items.map((c) => (
              <CartItem
                key={c.lineId}
                item={c}
                selected={selected.has(c.lineId)}
                onToggleSelected={() => toggleItem(c.lineId)}
                onQtyChange={(qty) => updateQty(c.lineId, qty)}
                onRemove={() => removeItem(c.lineId)}
              />
            ))}
            {/* Going back lives at the top of the page, not down here next to an
                unrelated promo field. */}
            <div className="flex flex-wrap items-center gap-2.5 px-4 py-4 sm:gap-3.5 sm:px-6 sm:py-5">
              <input
                placeholder="Promo code"
                className="min-w-0 max-w-[230px] flex-1 rounded-full border border-[#EFDCE1] px-[18px] py-3 text-sm outline-none"
              />
              <button className="flex-none rounded-full border-[1.5px] border-[#E9BFCA] bg-white px-[22px] py-3 text-[13px] font-bold text-[#E0356F] hover:bg-[#FDF1F3]">
                Apply
              </button>
            </div>
          </div>

          <CartSummary
            subtotal={subtotal}
            shipping={shipping}
            tax={tax}
            total={total}
            selectedCount={selectedItems.length}
            totalCount={items.length}
            selectedLineIds={selectedItems.map((i) => i.lineId)}
          />
        </div>
      </div>

      {/* Mobile checkout bar — the summary card's own CTA is hidden below lg. */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#F2E4E7] bg-white px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
        <button
          disabled={selectedItems.length === 0}
          onClick={() => {
            if (selectedItems.length === 0) return;
            setCheckoutSelection(selectedItems.map((i) => i.lineId));
            requireAuth(() => router.push("/checkout/shipping"));
          }}
          className="w-full rounded-full bg-[#E0356F] py-[15px] text-center text-[15px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {selectedItems.length === 0 ? "Select an item to check out" : `Checkout · ${formatPrice(total)}`}
        </button>
      </div>
    </div>
  );
}
