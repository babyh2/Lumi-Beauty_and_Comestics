"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import MiniCart from "./MiniCart";

export default function CartButton() {
  const hydrated = useHydrated();
  const cartCount = useCartStore((s) => s.getItemCount());
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 200);
  };

  return (
    <div className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <Link
        href="/cart"
        title="Cart"
        className="relative grid h-[38px] w-[38px] place-items-center rounded-full transition-colors hover:bg-white/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="1.6">
          <path d="M6 8h12l-1 11H7L6 8z" />
          <path d="M9.2 8V6.4a2.8 2.8 0 015.6 0V8" />
        </svg>
        {hydrated && cartCount > 0 ? (
          <span className="absolute -right-px -top-px min-w-[18px] rounded-full bg-[#E0356F] px-1 text-center text-[11px] font-bold leading-[18px] text-white">
            {cartCount}
          </span>
        ) : null}
      </Link>
      {open ? <MiniCart onNavigate={() => setOpen(false)} /> : null}
    </div>
  );
}

export { CartButton };
