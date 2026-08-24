"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";

export default function MiniCart({ onNavigate }: { onNavigate?: () => void }) {
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.getTotal());

  return (
    <div className="absolute right-0 top-full z-50 w-[320px] overflow-hidden rounded-2xl border border-[#F2E4E7] bg-white shadow-[0_16px_40px_rgba(46,27,35,0.16)]">
      {items.length === 0 ? (
        <div className="p-6 text-center text-sm text-[#7C6670]">
          Your cart is empty.
        </div>
      ) : (
        <>
          <div className="flex max-h-[260px] flex-col gap-3 overflow-auto p-4">
            {items.map((c) => (
              <div key={c.variant_id} className="flex items-center gap-3">
                <span className="flex-1 truncate">
                  <span className="block truncate text-[13px] font-bold text-[#1A1013]">
                    {c.title}
                  </span>
                  <span className="block text-xs font-medium text-[#7C6670]">
                    {c.metadata?.color ?? ""} · ×{c.quantity}
                  </span>
                </span>
                <span className="text-[13px] font-extrabold text-[#1A1013]">
                  {formatPrice((c.unit_price * c.quantity) / 100)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[#F4E7EA] px-4 py-3 text-sm">
            <span className="font-semibold text-[#5B444C]">Subtotal</span>
            <span className="font-extrabold text-[#1A1013]">
              {formatPrice(total / 100)}
            </span>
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
