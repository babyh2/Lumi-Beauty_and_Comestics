"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useHydrated } from "@/hooks/useHydrated";

/**
 * Routes that own the bottom edge already — auth screens, and any flow with a
 * sticky action bar (product detail, cart, checkout). Stacking a tab bar under
 * those would eat ~140px of a 844px screen.
 */
const HIDDEN_ON = [/^\/auth(\/|$)/, /^\/checkout(\/|$)/, /^\/cart$/, /^\/products\/[^/]+$/];

const ICON = {
  home: (
    <>
      <path d="M4 10.6L12 4l8 6.6" />
      <path d="M6.4 9.6V20h11.2V9.6" />
    </>
  ),
  shop: (
    <>
      <path d="M4.5 7.5h15L18.4 20H5.6L4.5 7.5z" />
      <path d="M9 7.5V6a3 3 0 016 0v1.5" />
    </>
  ),
  assistant: <path d="M20 12a8 8 0 01-8 8H7l-3 2 1-4a8 8 0 1115-6z" />,
  cart: (
    <>
      <circle cx="9.5" cy="19.5" r="1.4" />
      <circle cx="17" cy="19.5" r="1.4" />
      <path d="M3 4h2.2l2.4 11.2h10.6L20 8H6" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.8 20c.9-3.6 3.8-5.4 7.2-5.4S18.3 16.4 19.2 20" />
    </>
  ),
};

export default function MobileTabBar() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useCartStore((s) => s.items.length);
  const loggedInState = useAuthStore((s) => s.isLoggedIn);
  const isLoggedIn = hydrated ? loggedInState : true;

  if (HIDDEN_ON.some((re) => re.test(pathname))) return null;

  const tabs = [
    { key: "home", label: "Home", href: "/", icon: ICON.home, active: pathname === "/" },
    {
      key: "shop",
      label: "Shop",
      href: "/products",
      icon: ICON.shop,
      active: pathname.startsWith("/products") || pathname.startsWith("/brands"),
    },
    { key: "assistant", label: "Assistant", icon: ICON.assistant, active: false },
    {
      key: "cart",
      label: "Cart",
      href: "/cart",
      icon: ICON.cart,
      active: pathname === "/cart",
      badge: hydrated && cartCount > 0 ? cartCount : 0,
    },
    {
      key: "account",
      label: "Account",
      href: isLoggedIn ? "/account" : "/auth/login",
      icon: ICON.account,
      active: pathname.startsWith("/account"),
    },
  ];

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the page. Only the
          routes that keep the tab bar pay for it. */}
      <div className="h-[68px] md:hidden" />
      <nav className="fixed inset-x-0 bottom-0 z-50 flex items-stretch justify-between border-t border-[#F2E4E7] bg-white px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
        {tabs.map((tab) => {
          const color = tab.active ? "#E0356F" : "#A0888F";
          const className = "flex min-w-[56px] flex-1 flex-col items-center gap-[5px]";
          const body = (
            <>
              <span className="relative">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7">
                  {tab.icon}
                </svg>
                {tab.badge ? (
                  <span className="absolute -right-2 -top-1.5 min-w-[16px] rounded-full bg-[#E0356F] px-1 text-center text-[10px] font-bold leading-4 text-white">
                    {tab.badge}
                  </span>
                ) : null}
              </span>
              <span className="text-[10.5px] font-semibold" style={{ color }}>
                {tab.label}
              </span>
            </>
          );

          if (!tab.href) {
            return (
              <button
                key={tab.key}
                // The assistant is a global widget, not a route — it opens over
                // whatever page you are on.
                onClick={() => window.dispatchEvent(new CustomEvent("lumi:open-chat"))}
                className={className}
              >
                {body}
              </button>
            );
          }

          return (
            <Link key={tab.key} href={tab.href} className={className}>
              {body}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
