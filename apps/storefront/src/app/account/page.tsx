"use client";

import Link from "next/link";
import { useMemo } from "react";
import DashboardStats from "@/components/account/DashboardStats";
import { OrderCardCompact } from "@/components/account/OrderCard";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import { mergeOrders } from "@/lib/orders";
import { ORDERS } from "@/lib/mock-data";

export default function AccountDashboardPage() {
  const hydrated = useHydrated();
  const placedOrders = useCartStore((s) => s.orders);

  const orders = useMemo(
    () => (hydrated ? mergeOrders(placedOrders) : ORDERS),
    [hydrated, placedOrders]
  );

  return (
    <div>
      <h1 className="mb-1.5 text-[22px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:text-[30px]">
        Welcome back, John
      </h1>
      <p className="mb-5 text-[13px] font-medium text-[#7C6670] sm:mb-[26px] sm:text-[15px]">
        Here is what has been happening on your account.
      </p>

      <DashboardStats orderCount={orders.length} />

      <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white">
        <div className="flex items-center border-b border-[#F4E7EA] p-[20px_24px]">
          <span className="text-[17px] font-extrabold text-[#1A1013]">Recent orders</span>
          <Link href="/account/orders" className="ml-auto text-[13.5px] font-bold text-[#E0356F]">
            View all →
          </Link>
        </div>
        {orders.slice(0, 3).map((o) => (
          <OrderCardCompact key={o.id} order={o} />
        ))}
      </div>
    </div>
  );
}
