"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ALL_PRODUCTS, formatPrice } from "@lumi/shared";
import { ALL_ORDERS, MOD_REVIEWS, SUGGESTIONS, CONVERSATIONS } from "@/lib/mock-data";
import { useAuthStore } from "@/store/authStore";

const BELL = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B444C" strokeWidth="1.7">
    <path d="M18 15V10a6 6 0 10-12 0v5l-1.5 3h15L18 15z" />
    <path d="M10 21h4" />
  </svg>
);

const SEARCH_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A9949A" strokeWidth="1.8">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4.3-4.3" />
  </svg>
);

const NOTIFICATIONS = [
  {
    count: ALL_ORDERS.filter((o) => o.status === "Pending").length,
    label: "orders awaiting confirmation",
    href: "/orders",
  },
  {
    count: MOD_REVIEWS.filter((r) => r.status === "Pending").length,
    label: "reviews awaiting moderation",
    href: "/reviews",
  },
  {
    count: SUGGESTIONS.filter((s) => s.status === "Pending").length,
    label: "product suggestions to review",
    href: "/suggestions",
  },
  {
    count: CONVERSATIONS.filter((c) => c.unread > 0).length,
    label: "conversations waiting for a reply",
    href: "/conversations",
  },
].filter((n) => n.count > 0);

const NOTIFICATION_TOTAL = NOTIFICATIONS.reduce((sum, n) => sum + n.count, 0);

function useOutsideClick(ref: React.RefObject<HTMLElement>, onOutside: () => void) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onOutside]);
}

export default function PageShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const name = useAuthStore((s) => s.name) ?? "Admin";
  const email = useAuthStore((s) => s.email) ?? "";
  const logout = useAuthStore((s) => s.logout);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const [q, setQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useOutsideClick(searchRef, () => setSearchOpen(false));
  useOutsideClick(bellRef, () => setBellOpen(false));
  useOutsideClick(avatarRef, () => setAvatarOpen(false));

  const needle = q.trim().toLowerCase();
  const productMatches = useMemo(() => {
    if (needle.length < 2) return [];
    return ALL_PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(needle) || p.brand.toLowerCase().includes(needle)
    ).slice(0, 5);
  }, [needle]);
  const orderMatches = useMemo(() => {
    if (needle.length < 2) return [];
    return ALL_ORDERS.filter(
      (o) => o.id.toLowerCase().includes(needle) || o.customer.toLowerCase().includes(needle)
    ).slice(0, 4);
  }, [needle]);

  const goToProducts = () => {
    if (!q.trim()) return;
    router.push(`/products?q=${encodeURIComponent(q.trim())}`);
    setSearchOpen(false);
  };

  return (
    <div className="min-w-0">
      <header className="sticky top-0 z-20 flex h-[70px] items-center gap-5 border-b border-[#F2E4E7] bg-white px-8">
        <div>
          <div className="text-xl font-extrabold tracking-[-0.01em] text-[#1A1013]">{title}</div>
          <div className="mt-0.5 text-[12.5px] font-medium text-[#8C7178]">{subtitle}</div>
        </div>
        <div className="ml-auto flex items-center gap-3.5">
          <div ref={searchRef} className="relative">
            <div className="flex w-[280px] items-center gap-2.5 rounded-full border border-transparent bg-[#FDF9FA] px-4 py-2.5 focus-within:border-[#E0356F] focus-within:ring-2 focus-within:ring-[#E0356F]/20">
              {SEARCH_ICON}
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(e) => e.key === "Enter" && goToProducts()}
                placeholder="Search orders, products, customers"
                className="flex-1 border-0 bg-transparent text-[13.5px]"
                style={{ outline: "none" }}
              />
            </div>
            {searchOpen && needle.length >= 2 ? (
              <div className="absolute right-0 top-[calc(100%+8px)] w-[360px] overflow-hidden rounded-[16px] border border-[#F2E4E7] bg-white shadow-[0_16px_40px_rgba(46,27,35,0.16)]">
                {productMatches.length === 0 && orderMatches.length === 0 ? (
                  <div className="p-4 text-[13px] font-medium text-[#8C7178]">
                    No matches for &ldquo;{q.trim()}&rdquo;.
                  </div>
                ) : (
                  <>
                    {productMatches.length > 0 ? (
                      <div className="border-b border-[#F4E7EA] p-2">
                        <div className="px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
                          Products
                        </div>
                        {productMatches.map((p) => (
                          <Link
                            key={p.id}
                            href={`/products/${p.id}/edit`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 hover:bg-[#FDF7F8]"
                          >
                            <span
                              className="block h-8 w-8 flex-none rounded-[8px] bg-cover bg-center"
                              style={{ backgroundImage: `url(${p.thumbnail})` }}
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13px] font-bold text-[#1A1013]">{p.name}</span>
                              <span className="block truncate text-[11.5px] font-medium text-[#8C7178]">{p.brand}</span>
                            </span>
                            <span className="text-[12.5px] font-bold text-[#1A1013]">{formatPrice(p.price)}</span>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                    {orderMatches.length > 0 ? (
                      <div className="p-2">
                        <div className="px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
                          Orders
                        </div>
                        {orderMatches.map((o) => (
                          <Link
                            key={o.id}
                            href={`/orders/${o.id.replace("#", "")}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 hover:bg-[#FDF7F8]"
                          >
                            <span className="text-[13px] font-bold text-[#1A1013]">{o.id}</span>
                            <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-[#8C7178]">
                              {o.customer}
                            </span>
                            <span className="text-[12.5px] font-bold text-[#1A1013]">{o.total}</span>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                    {productMatches.length > 0 ? (
                      <button
                        onClick={goToProducts}
                        className="block w-full border-t border-[#F4E7EA] bg-transparent p-3 text-center text-[12.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                      >
                        See all products matching &ldquo;{q.trim()}&rdquo;
                      </button>
                    ) : null}
                  </>
                )}
              </div>
            ) : null}
          </div>

          <div ref={bellRef} className="relative">
            <button
              onClick={() => setBellOpen((v) => !v)}
              className="relative grid h-[38px] w-[38px] place-items-center rounded-[11px] border border-[#F2E4E7] bg-white hover:bg-[#FDF7F8]"
            >
              {BELL}
              {NOTIFICATION_TOTAL > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-[17px] w-[17px] place-items-center rounded-full bg-[#E0356F] text-[10px] font-bold text-white">
                  {NOTIFICATION_TOTAL}
                </span>
              ) : null}
            </button>
            {bellOpen ? (
              <div className="absolute right-0 top-[calc(100%+8px)] w-[300px] overflow-hidden rounded-[16px] border border-[#F2E4E7] bg-white shadow-[0_16px_40px_rgba(46,27,35,0.16)]">
                <div className="border-b border-[#F4E7EA] p-[14px_16px] text-[13px] font-extrabold text-[#1A1013]">
                  Notifications
                </div>
                {NOTIFICATIONS.length === 0 ? (
                  <div className="p-4 text-[13px] font-medium text-[#8C7178]">You&rsquo;re all caught up.</div>
                ) : (
                  <div className="p-2">
                    {NOTIFICATIONS.map((n) => (
                      <Link
                        key={n.label}
                        href={n.href}
                        onClick={() => setBellOpen(false)}
                        className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2.5 hover:bg-[#FDF7F8]"
                      >
                        <span className="grid h-7 w-7 flex-none place-items-center rounded-[8px] bg-[#F6C9D4] text-[12px] font-extrabold text-[#B81C54]">
                          {n.count}
                        </span>
                        <span className="text-[13px] font-semibold text-[#3F2A31]">{n.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : null}
          </div>

          <div ref={avatarRef} className="relative">
            <button
              onClick={() => setAvatarOpen((v) => !v)}
              className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#F1DDE1] text-[13px] font-extrabold text-[#B81C54]"
            >
              {initials}
            </button>
            {avatarOpen ? (
              <div className="absolute right-0 top-[calc(100%+8px)] w-[220px] overflow-hidden rounded-[16px] border border-[#F2E4E7] bg-white shadow-[0_16px_40px_rgba(46,27,35,0.16)]">
                <div className="border-b border-[#F4E7EA] p-[14px_16px]">
                  <div className="text-[13.5px] font-bold text-[#1A1013]">{name}</div>
                  <div className="truncate text-[12px] font-medium text-[#8C7178]">{email}</div>
                </div>
                <Link
                  href="/settings"
                  onClick={() => setAvatarOpen(false)}
                  className="block px-4 py-3 text-[13px] font-semibold text-[#3F2A31] hover:bg-[#FDF7F8]"
                >
                  Account settings
                </Link>
                <button
                  onClick={() => {
                    setAvatarOpen(false);
                    logout();
                    router.push("/auth/login");
                  }}
                  className="block w-full border-t border-[#F4E7EA] px-4 py-3 text-left text-[13px] font-semibold text-[#B0868F] hover:bg-[#FDF7F8] hover:text-[#E0356F]"
                >
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </header>
      <div className="p-[28px_32px_60px]">{children}</div>
    </div>
  );
}
