"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Avatar from "@/components/common/Avatar";
import { NAV_ITEMS } from "@/lib/mock-data";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useHydrated } from "@/hooks/useHydrated";

const ACCOUNT_LINKS = [
  { label: "My orders", href: "/account/orders" },
  { label: "My reviews", href: "/account/reviews" },
  { label: "Product suggestions", href: "/account/suggestions" },
  { label: "Profile settings", href: "/account/profile" },
];

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const loggedInState = useAuthStore((s) => s.isLoggedIn);
  const logout = useAuthStore((s) => s.logout);
  const savedCount = useWishlistStore((s) => s.ids.length);
  const isLoggedIn = hydrated ? loggedInState : true;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    // Hidden from md up — close on the way there rather than leaving the page
    // scroll-locked behind an invisible drawer.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => desktop.matches && onClose();
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, onClose]);

  // Rendered into <body>: the header is a sticky z-40 element, so anything
  // nested inside it is trapped below the z-50 tab bar.
  if (!open || !hydrated) return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] md:hidden">
      <button aria-label="Close menu" onClick={onClose} className="absolute inset-0 h-full w-full bg-[rgba(26,16,19,0.42)]" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="absolute inset-y-0 right-0 flex w-[84%] max-w-[330px] flex-col bg-white shadow-[-12px_0_34px_rgba(46,27,35,0.2)]"
      >
        <div className="flex flex-none items-center gap-3 border-b border-[#F4E7EA] px-5 py-4">
          <span className="flex items-center gap-[7px]">
            <span className="text-xl font-extrabold tracking-[-0.02em] text-[#1A1013]">Lumi</span>
            <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-[#E0356F]" />
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-[#FBEAEE] text-[13px] text-[#B81C54]"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {isLoggedIn ? (
            <Link
              href="/account"
              onClick={onClose}
              className="mb-5 flex items-center gap-3 rounded-[14px] bg-[#FDF7F8] p-3.5"
            >
              <Avatar initials="JD" size="md" />
              <span>
                <span className="block text-[15px] font-bold text-[#1A1013]">John Doe</span>
                <span className="mt-0.5 block text-xs font-medium text-[#6B4F58]">john@mail.com</span>
              </span>
            </Link>
          ) : (
            <Link
              href="/auth/login"
              onClick={onClose}
              className="mb-5 block rounded-full bg-[#E0356F] py-3.5 text-center text-sm font-bold text-white"
            >
              Sign in
            </Link>
          )}

          <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#A0888F]">Shop</div>
          <div className="mb-5 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="border-b border-[#F6EDEF] py-3.5 text-[15px] font-semibold text-[#1A1013]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/products"
              onClick={onClose}
              className="border-b border-[#F6EDEF] py-3.5 text-[15px] font-semibold text-[#1A1013]"
            >
              All products
            </Link>
          </div>

          <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#A0888F]">You</div>
          <div className="flex flex-col">
            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center border-b border-[#F6EDEF] py-3.5 text-[15px] font-semibold text-[#1A1013]"
            >
              Wishlist
              {hydrated && savedCount > 0 ? (
                <span className="ml-auto rounded-full bg-[#FBEAEE] px-2.5 py-1 text-[11px] font-bold text-[#B81C54]">
                  {savedCount}
                </span>
              ) : null}
            </Link>
            {ACCOUNT_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="border-b border-[#F6EDEF] py-3.5 text-[15px] font-semibold text-[#1A1013]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {isLoggedIn ? (
          <div className="flex-none border-t border-[#F4E7EA] px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
            <button
              onClick={() => {
                logout();
                onClose();
                router.push("/auth/login");
              }}
              className="w-full rounded-full border-[1.5px] border-[#E9BFCA] py-3 text-sm font-bold text-[#E0356F]"
            >
              Sign out
            </button>
          </div>
        ) : null}
      </div>
    </div>,
    document.body
  );
}
