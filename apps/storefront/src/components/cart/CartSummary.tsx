"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import { formatPrice } from "@/lib/format";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { useCartStore } from "@/store/cartStore";

export default function CartSummary({
  subtotal,
  shipping,
  tax,
  total,
  selectedCount,
  totalCount,
  selectedLineIds,
  checkoutHref = "/checkout/shipping",
}: {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  selectedCount: number;
  totalCount: number;
  selectedLineIds: string[];
  checkoutHref?: string;
}) {
  const router = useRouter();
  const requireAuth = useRequireAuth();
  const setCheckoutSelection = useCartStore((s) => s.setCheckoutSelection);
  const disabled = selectedCount === 0;

  return (
    <div className="rounded-[18px] border border-[#F2E4E7] bg-[#FDF7F8] p-[26px]">
      <div className="mb-5 text-[19px] font-extrabold text-[#1A1013]">Order summary</div>
      <div className="flex flex-col gap-[13px] text-[15px] font-medium text-[#5B444C]">
        <div className="flex justify-between">
          <span>Subtotal {totalCount > 0 ? `(${selectedCount} selected)` : ""}</span>
          <span className="font-bold text-[#1A1013]">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="font-bold text-[#3F8A63]">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between">
          <span>Estimated tax</span>
          <span className="font-bold text-[#1A1013]">{formatPrice(tax)}</span>
        </div>
      </div>
      <div className="my-5 border-t border-dashed border-[#E9D6DB]" />
      <div className="mb-[22px] flex items-baseline justify-between">
        <span className="text-base font-bold text-[#1A1013]">Total</span>
        <span className="text-[28px] font-extrabold text-[#1A1013]">{formatPrice(total)}</span>
      </div>
      {/* Below lg the cart page pins its own checkout bar to the bottom edge,
          so this button would be a duplicate CTA. */}
      <div className="hidden lg:block">
        <Button
          variant="primary"
          fullWidth
          disabled={disabled}
          onClick={() => {
            if (disabled) return;
            setCheckoutSelection(selectedLineIds);
            requireAuth(() => router.push(checkoutHref));
          }}
          className="shadow-[0_6px_18px_rgba(168,74,102,0.26)]"
        >
          Checkout ({selectedCount})
        </Button>
        <div className="mt-4 text-center text-xs leading-[1.6] text-[#6B4F58]">Secure checkout · 30-day returns</div>
      </div>
    </div>
  );
}
