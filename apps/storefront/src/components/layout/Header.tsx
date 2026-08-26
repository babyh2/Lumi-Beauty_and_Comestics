"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, Suspense } from "react";
import MainNav from "./MainNav";
import MobileMenu from "./MobileMenu";
import CartButton from "@/components/cart/CartButton";
import { useAuthStore } from "@/store/authStore";
import { useHydrated } from "@/hooks/useHydrated";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const hydrated = useHydrated();
  const loggedInState = useAuthStore((s) => s.isLoggedIn);
  const isLoggedIn = hydrated ? loggedInState : false;

  const submitSearch = () => {
    router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F3CFD6] bg-[#FADEE3]">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center gap-3 px-4 md:h-[72px] md:gap-9 md:px-10">
        <Link href="/" className="flex flex-none items-center py-1">
          <img src="/logo.png" alt="Lumi" className="h-10 sm:h-12 w-auto object-contain" />
        </Link>

        <Suspense fallback={null}>
          <MainNav className="md:ml-6" />
        </Suspense>

        <div className="flex max-w-[400px] flex-1 items-center gap-2 rounded-full border border-transparent bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(46,27,35,0.05)] focus-within:border-[#E0356F] focus-within:ring-2 focus-within:ring-[#E0356F]/20 md:gap-2.5 md:px-[18px] md:py-[11px]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8A6B72"
            strokeWidth="1.8"
            className="flex-none"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4.3-4.3" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (pathname !== "/search") router.push("/search");
            }}
            onKeyDown={(e) => e.key === "Enter" && submitSearch()}
            placeholder="Search makeup products..."
            className="w-full min-w-0 flex-1 border-0 bg-transparent text-[12.5px] text-[#1A1013] md:text-sm outline-none"
          />
        </div>

        <div className="ml-auto flex flex-none items-center gap-1 md:gap-3.5">
          <Link
            href="/account/reviews"
            title="Wishlist"
            className="hidden h-[38px] w-[38px] place-items-center rounded-full transition-colors hover:bg-white/60 md:grid"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="1.6">
              <path d="M20.8 8.6c0 4.6-8.8 9.9-8.8 9.9S3.2 13.2 3.2 8.6A4.6 4.6 0 0112 6.9a4.6 4.6 0 018.8 1.7z" />
            </svg>
          </Link>
          <Link
            href={isLoggedIn ? "/account" : "/auth/login"}
            title={isLoggedIn ? "Account" : "Sign in"}
            className="hidden h-[38px] w-[38px] place-items-center rounded-full transition-colors hover:bg-white/60 md:grid"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="1.6">
              <circle cx="12" cy="8" r="3.6" />
              <path d="M4.8 20c.9-3.6 3.8-5.4 7.2-5.4S18.3 16.4 19.2 20" />
            </svg>
          </Link>
          <CartButton />

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white/70 md:hidden"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

export { Header };
