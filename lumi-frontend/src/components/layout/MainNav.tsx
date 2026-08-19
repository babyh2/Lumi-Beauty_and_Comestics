"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { NAV_ITEMS } from "@/lib/mock-data";

export default function MainNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isActive = (href: string) => {
    const [hrefPath, hrefQuery] = href.split("?");
    if (pathname !== hrefPath) return false;
    if (!hrefQuery) return true;
    return new URLSearchParams(hrefQuery).get("type") === searchParams.get("type");
  };

  return (
    <nav className={`hidden items-center gap-1 md:flex ${className}`}>
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`rounded-full px-[15px] py-2 text-[15px] font-semibold transition-colors ${
              active
                ? "bg-white text-[#E0356F]"
                : "text-[#3B2229] hover:bg-white/55"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export { MainNav };
