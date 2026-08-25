"use client";

import Link from "next/link";
import Button from "@/components/common/Button";
import OrderStatusBadge from "./OrderStatusBadge";
import type { OrderListItem } from "@/lib/orders";

export function OrderCardCompact({ order }: { order: OrderListItem }) {
  return (
    <Link
      href={`/account/orders/${order.orderId}`}
      className="block border-b border-[#F8F0F2] px-4 py-3.5 last:border-b-0 hover:bg-[#FDF7F8] sm:flex sm:flex-wrap sm:items-center sm:gap-[18px] sm:px-6 sm:py-4"
    >
      {/* `sm:contents` flattens this wrapper back into the row above so the
          desktop column widths still line up. */}
      <span className="flex items-center gap-3 sm:contents">
        <span className="text-sm font-bold text-[#1A1013] sm:w-[88px]">{order.id}</span>
        <span className="hidden text-[13.5px] font-medium text-[#7C6670] sm:block sm:w-[110px]">{order.date}</span>
        <span className="hidden flex-1 text-[13.5px] font-medium text-[#7C6670] sm:block">{order.items}</span>
        <span className="ml-auto sm:ml-0">
          <OrderStatusBadge status={order.status} />
        </span>
        <span className="hidden text-[15px] font-extrabold text-[#1A1013] sm:block sm:w-[78px] sm:text-right">
          {order.total}
        </span>
      </span>
      <span className="mt-2 flex items-center justify-between gap-3 sm:hidden">
        <span className="truncate text-[12px] font-medium text-[#7C6670]">
          {order.date} · {order.items}
        </span>
        <span className="flex-none text-sm font-extrabold text-[#1A1013]">{order.total}</span>
      </span>
    </Link>
  );
}

export default function OrderCard({ order }: { order: OrderListItem }) {
  return (
    <div className="rounded-[15px] border border-[#F2E4E7] bg-white p-4 sm:rounded-[18px] sm:px-6 sm:py-[22px]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#F6EDEF] pb-3.5 sm:gap-3.5 sm:pb-4">
        <span className="text-[15px] font-extrabold text-[#1A1013] sm:text-base">{order.id}</span>
        <OrderStatusBadge status={order.status} />
        <span className="ml-auto text-base font-extrabold text-[#1A1013] sm:text-lg">{order.total}</span>
        <span className="w-full text-[12px] font-medium text-[#6B4F58] sm:order-first sm:w-auto sm:text-[13px]">
          Placed {order.date}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3 pt-3.5 sm:gap-3.5 sm:pt-4">
        <span
          className="block h-[52px] w-[52px] flex-none rounded-xl sm:h-[60px] sm:w-[60px]"
          style={{ backgroundImage: "repeating-linear-gradient(45deg,#F3E2E5 0 7px,#FAF2F3 7px 14px)" }}
        />
        <span
          className="hidden h-[60px] w-[60px] flex-none rounded-xl sm:block"
          style={{ backgroundImage: "repeating-linear-gradient(45deg,#F3E2E5 0 7px,#FAF2F3 7px 14px)" }}
        />
        <span className="flex-1 text-[12.5px] font-medium text-[#5B444C] sm:text-sm">{order.items}</span>
        <div className="flex w-full gap-2 sm:w-auto sm:gap-3.5">
          <Button
            href={`/account/orders/${order.orderId}`}
            variant="outline"
            className="flex-1 !px-4 !py-[11px] !text-[12.5px] sm:flex-none sm:!px-5 sm:!text-[13px]"
          >
            View details
          </Button>
        </div>
      </div>
    </div>
  );
}
