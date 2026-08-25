"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "Dashboard", href: "/account" },
  { label: "Profile settings", href: "/account/profile" },
  { label: "My orders", href: "/account/orders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "My reviews", href: "/account/reviews" },
  { label: "Product suggestions", href: "/account/suggestions" },
];

export default function AccountNav({ variant = "sidebar" }: { variant?: "sidebar" | "pills" }) {
  const pathname = usePathname();
  const isPills = variant === "pills";

  return (
    <>
      {NAV.map((item) => {
        const active =
          pathname === item.href || (item.href === "/account/orders" && pathname.startsWith("/account/orders"));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              isPills
                ? "flex-none whitespace-nowrap rounded-full border px-4 py-2.5 text-[12.5px] font-semibold"
                : "rounded-[11px] px-3.5 py-3 text-left text-[14.5px] font-semibold"
            }
            style={
              isPills
                ? {
                    background: active ? "#E0356F" : "#fff",
                    color: active ? "#fff" : "#6F5A63",
                    borderColor: active ? "#E0356F" : "#EFDCE1",
                  }
                : { background: active ? "#FBEAEE" : "transparent", color: active ? "#8C3A53" : "#5B444C" }
            }
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
