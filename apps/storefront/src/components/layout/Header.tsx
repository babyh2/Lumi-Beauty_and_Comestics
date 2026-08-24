"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, Suspense } from "react";
import MainNav from "./MainNav";
import CartButton from "@/components/cart/CartButton";
import { useAuthStore } from "@/store/authStore";
import { useHydrated } from "@/hooks/useHydrated";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const hydrated = useHydrated();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoggedIn = hydrated ? isAuthenticated : false;

  const submitSearch = () => {
    router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F3CFD6] bg-[#FADEE3]">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-9 px-10">
        <Link href="/" className="flex flex-none items-center gap-[7px]">
          <span className="text-2xl font-extrabold leading-none tracking-[-0.02em] text-[#1A1013]">Lumi</span>
          <span className="mt-1 block h-[7px] w-[7px] rounded-full bg-[#E0356F]" />
        </Link>

        <Suspense fallback={null}>
          <MainNav className="md:ml-6" />
        </Suspense>

        <div className="flex max-w-[400px] flex-1 items-center gap-2.5 rounded-full border border-transparent bg-white px-[18px] py-[11px] shadow-[0_1px_2px_rgba(46,27,35,0.05)] focus-within:border-[#E0356F] focus-within:ring-2 focus-within:ring-[#E0356F]/20">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8A6B72" strokeWidth="1.8">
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
            className="flex-1 border-0 bg-transparent text-sm text-[#1A1013] outline-none"
          />
        </div>

        <div className="ml-auto flex items-center gap-3.5">
          <Link
            href="/account/reviews"
            title="Wishlist"
            className="grid h-[38px] w-[38px] place-items-center rounded-full transition-colors hover:bg-white/60"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="1.6">
              <path d="M20.8 8.6c0 4.6-8.8 9.9-8.8 9.9S3.2 13.2 3.2 8.6A4.6 4.6 0 0112 6.9a4.6 4.6 0 018.8 1.7z" />
            </svg>
          </Link>
          <Link
            href={isLoggedIn ? "/account" : "/auth/login"}
            title={isLoggedIn ? "Account" : "Sign in"}
            className="grid h-[38px] w-[38px] place-items-center rounded-full transition-colors hover:bg-white/60"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="1.6">
              <circle cx="12" cy="8" r="3.6" />
              <path d="M4.8 20c.9-3.6 3.8-5.4 7.2-5.4S18.3 16.4 19.2 20" />
            </svg>
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}

export { Header };
