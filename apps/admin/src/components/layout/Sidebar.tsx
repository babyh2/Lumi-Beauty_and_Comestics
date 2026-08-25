"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";
import { ALL_ORDERS, MOD_REVIEWS, SUGGESTIONS, CONVERSATIONS } from "@/lib/mock-data";
import { outOfStockCount, lowStockCount } from "@lumi/shared";
import { useAuthStore } from "@/store/authStore";

const COUNTS = {
  inventory: outOfStockCount() + lowStockCount(),
  orders: ALL_ORDERS.filter((o) => o.status === "Pending").length,
  reviews: MOD_REVIEWS.filter((r) => r.status === "Pending").length,
  suggestions: SUGGESTIONS.filter((s) => s.status === "Pending").length,
  conversations: CONVERSATIONS.filter((c) => c.unread > 0).length,
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const name = useAuthStore((s) => s.name) ?? "Admin";
  const logout = useAuthStore((s) => s.logout);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside className="sticky top-0 flex h-screen flex-col gap-1.5 overflow-auto border-r border-[#F2E4E7] bg-white p-[22px_18px]">
      <div className="flex items-center gap-[7px] px-2.5 pb-5 pt-1.5">
        <span className="text-[21px] font-extrabold text-[#1A1013]">Lumi</span>
        <span className="mt-0.5 block h-1.5 w-1.5 rounded-full bg-[#E0356F]" />
        <span className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E0356F]">Admin</span>
      </div>

      <div className="mb-3.5 flex items-center gap-3 rounded-2xl bg-[#FDF7F8] p-3.5">
        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-full bg-[#F1DDE1] text-[15px] font-extrabold text-[#B81C54]">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-[#1A1013]">{name}</span>
          <span className="block text-[11.5px] font-medium text-[#8C7178]">Super admin</span>
        </span>
      </div>

      {NAV_ITEMS.map((item) => {
        const active = item.match.some((m) => (m === "/" ? pathname === "/" : pathname.startsWith(m)));
        const count = item.countKey ? COUNTS[item.countKey] : undefined;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-[11px] rounded-xl px-[13px] py-[11px] text-sm font-semibold"
            style={{ background: active ? "#FBEAEE" : "transparent", color: active ? "#8C3A53" : "#5B444C" }}
          >
            <span
              className="block h-[7px] w-[7px] flex-none rounded-full"
              style={{ background: active ? "#E0356F" : "#E4D3D7" }}
            />
            <span className="flex-1">{item.label}</span>
            {count ? (
              <span className="rounded-full bg-[#F6C9D4] px-2 py-0.5 text-[11px] font-bold text-[#B81C54]">
                {count}
              </span>
            ) : null}
          </Link>
        );
      })}

      <div className="mt-auto border-t border-[#F4E7EA] pt-[18px]">
        <button
          onClick={() => {
            logout();
            router.push("/auth/login");
          }}
          className="w-full rounded-xl px-[13px] py-[11px] text-left text-sm font-semibold text-[#B0868F] hover:bg-[#FDF7F8] hover:text-[#E0356F]"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
