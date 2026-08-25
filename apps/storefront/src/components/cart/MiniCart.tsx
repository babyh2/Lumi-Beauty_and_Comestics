"use client";

import Link from "next/link";
import ProductImage from "@/components/product/ProductImage";
import { useCartStore, computeTotals } from "@/store/cartStore";
import { formatPrice } from "@/lib/format";

export default function MiniCart({ onNavigate }: { onNavigate?: () => void }) {
  const items = useCartStore((s) => s.items);
  const { subtotal } = computeTotals(items);

  return (
    <div className="absolute right-0 top-full z-50 w-[320px] overflow-hidden rounded-2xl border border-[#F2E4E7] bg-white shadow-[0_16px_40px_rgba(46,27,35,0.16)]">
      {items.length === 0 ? (
        <div className="p-6 text-center text-sm text-[#7C6670]">Your cart is empty.</div>
      ) : (
        <>
          <div className="flex max-h-[260px] flex-col gap-3 overflow-auto p-4">
            {items.map((c) => (
              <div key={c.lineId} className="flex items-center gap-3">
                <div className="h-11 w-11 flex-none overflow-hidden rounded-lg bg-white">
                  <ProductImage src={c.image ?? ""} alt={c.name} className="h-full w-full" />
                </div>
                <span className="flex-1 truncate">
                  <span className="block truncate text-[13px] font-bold text-[#1A1013]">{c.name}</span>
                  <span className="block text-xs font-medium text-[#7C6670]">
                    {c.shade} · ×{c.qty}
                  </span>
                </span>
                <span className="text-[13px] font-extrabold text-[#1A1013]">
                  {formatPrice(c.price * c.qty)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[#F4E7EA] px-4 py-3 text-sm">
            <span className="font-semibold text-[#5B444C]">Subtotal</span>
            <span className="font-extrabold text-[#1A1013]">{formatPrice(subtotal)}</span>
          </div>
        </>
      )}
      <Link
        href="/cart"
        onClick={onNavigate}
        className="block bg-[#E0356F] py-3 text-center text-sm font-bold text-white hover:bg-[#B81C54]"
      >
        View cart
      </Link>
    </div>
  );
}
