"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import PillTabs from "@/components/PillTabs";
import Badge from "@/components/Badge";
import {
  CURRENT_MONTH,
  MONTH_ORDERS,
  ORDER_TABS,
  PENDING_ACTIONS,
  getMonth,
  monthInRange,
  monthKpis,
  revenueSeries,
  type RevenueRange,
} from "@/lib/mock-data";

const RANGE_TABS: RevenueRange[] = ["30D", "90D", "6M", "1Y"];
const RANGE_LABEL: Record<RevenueRange, string> = {
  "30D": "Last 30 days",
  "90D": "Last 90 days",
  "6M": "Last 6 months",
  "1Y": "Last 12 months",
};

export default function DashboardPage() {
  const [range, setRange] = useState<RevenueRange>("1Y");
  const [monthKey, setMonthKey] = useState(CURRENT_MONTH.key);
  const [orderTab, setOrderTab] = useState("All");

  const month = getMonth(monthKey);
  const isCurrentMonth = monthKey === CURRENT_MONTH.key;
  const kpis = useMemo(() => monthKpis(monthKey), [monthKey]);
  const revenueBars = useMemo(() => revenueSeries(range, monthKey), [range, monthKey]);

  // Đổi khoảng thời gian mà tháng đang xem rơi ra ngoài biểu đồ thì kéo về tháng
  // hiện tại, để cột được tô đậm luôn nhìn thấy được.
  const changeRange = (next: RevenueRange) => {
    setRange(next);
    if (!monthInRange(monthKey, next)) setMonthKey(CURRENT_MONTH.key);
  };

  const monthOrders = MONTH_ORDERS[monthKey] ?? [];
  const recentOrders = useMemo(() => {
    const filtered = orderTab === "All" ? monthOrders : monthOrders.filter((o) => o.status === orderTab);
    return filtered.slice(0, 6);
  }, [orderTab, monthOrders]);

  return (
    <PageShell title="Dashboard" subtitle="Overview of sales, orders and pending work">
      <div className="grid grid-cols-[1fr_300px] items-start gap-6">
        <div>
          {/* Băng cho biết đang xem tháng nào — khi xem tháng cũ thì đổi màu và
              cho một đường thoát nhanh về tháng hiện tại. */}
          <div
            className="mb-4 flex items-center gap-3 rounded-xl border px-4 py-3"
            style={{
              borderColor: isCurrentMonth ? "#F2E4E7" : "#F6C9D4",
              background: isCurrentMonth ? "#fff" : "#FDF1F4",
            }}
          >
            <span className="text-[13px] font-semibold text-[#3F2A31]">
              Showing <span className="font-extrabold text-[#1A1013]">{month.label}</span>
            </span>
            <span className="text-[12.5px] font-medium text-[#8C7178]">
              {isCurrentMonth ? "· current month" : "· historical view"}
            </span>
            {!isCurrentMonth ? (
              <button
                type="button"
                onClick={() => setMonthKey(CURRENT_MONTH.key)}
                className="ml-auto rounded-full bg-[#E0356F] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#C82A5F]"
              >
                Back to {CURRENT_MONTH.short} {CURRENT_MONTH.label.slice(-4)}
              </button>
            ) : (
              <span className="ml-auto text-[12px] font-medium text-[#9B848B]">
                Click any bar below to review a past month
              </span>
            )}
          </div>

          <div className="mb-6 grid grid-cols-4 gap-[18px]">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-2xl border border-[#F2E4E7] bg-white p-[20px_22px]">
                <div className="text-[13px] font-medium text-[#8C7178]">{k.label}</div>
                <div className="mt-2.5 flex items-baseline gap-2.5">
                  <span className="text-[27px] font-extrabold text-[#1A1013]">{k.value}</span>
                  <span className="text-[12.5px] font-bold" style={{ color: k.deltaFg }}>
                    {k.delta}
                  </span>
                </div>
                <div className="mt-3 h-[5px] overflow-hidden rounded-full bg-[#FBEAEE]">
                  <span className="block h-full rounded-full bg-[#E85D93]" style={{ width: k.bar }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mb-6 rounded-[18px] border border-[#F2E4E7] bg-white p-6">
            <div className="mb-5 flex items-center">
              <div>
                <div className="text-[17px] font-extrabold text-[#1A1013]">Revenue by month</div>
                <div className="mt-1 text-[12.5px] font-medium text-[#8C7178]">
                  {RANGE_LABEL[range]} · USD · click a bar to load that month
                </div>
              </div>
              <div className="ml-auto">
                <PillTabs items={RANGE_TABS} active={range} onChange={(v) => changeRange(v as RevenueRange)} bordered />
              </div>
            </div>
            <div className="flex h-[190px] items-end gap-3.5 pt-2.5">
              {revenueBars.map((b) => (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setMonthKey(b.key)}
                  aria-pressed={b.isSelected}
                  title={`${b.monthLabel} — ${b.value}`}
                  className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2.5 rounded-lg border-0 bg-transparent p-0"
                >
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: b.isSelected ? "#E0356F" : "#8C7178" }}
                  >
                    {b.value}
                  </span>
                  <span
                    className="block w-full rounded-t-lg transition-colors group-hover:brightness-95"
                    style={{ height: `${b.heightPct}%`, background: b.isSelected ? "#E0356F" : "#EEC9D4" }}
                  />
                  <span
                    className="text-[11px]"
                    style={{
                      color: b.isSelected ? "#E0356F" : "#9B848B",
                      fontWeight: b.isSelected ? 800 : 600,
                    }}
                  >
                    {b.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white">
            <div className="flex items-center gap-3.5 border-b border-[#F4E7EA] p-[20px_24px]">
              <span>
                <span className="block text-[17px] font-extrabold text-[#1A1013]">
                  {isCurrentMonth ? "Recent orders" : "Orders"}
                </span>
                <span className="mt-1 block text-[12.5px] font-medium text-[#8C7178]">{month.label}</span>
              </span>
              <div className="ml-auto">
                <PillTabs items={ORDER_TABS} active={orderTab} onChange={setOrderTab} />
              </div>
            </div>
            <div className="px-6">
              <div className="grid grid-cols-[96px_1fr_110px_130px_100px_90px] gap-3.5 border-b border-[#F4E7EA] py-3.5 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
                <span>Order</span>
                <span>Customer</span>
                <span>Date</span>
                <span>Status</span>
                <span className="text-right">Total</span>
                <span />
              </div>
              {recentOrders.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#8C7178]">
                  {isCurrentMonth
                    ? "No orders in this status."
                    : `No ${orderTab.toLowerCase()} orders in ${month.label}. Past months only hold settled orders.`}
                </div>
              ) : (
                recentOrders.map((o) => (
                  <div
                    key={o.id}
                    className="grid grid-cols-[96px_1fr_110px_130px_100px_90px] items-center gap-3.5 border-b border-[#F8F0F2] py-[15px]"
                  >
                    <span className="text-[13.5px] font-bold text-[#1A1013]">{o.id}</span>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="block h-[30px] w-[30px] flex-none rounded-full bg-[#F1DDE1]" />
                      <span className="truncate text-[13.5px] font-semibold text-[#3F2A31]">{o.customer}</span>
                    </span>
                    <span className="text-[13px] font-medium text-[#7C6670]">{o.date}</span>
                    <span>
                      <Badge tone={o.statusTone}>{o.status}</Badge>
                    </span>
                    <span className="text-right text-sm font-extrabold text-[#1A1013]">{o.total}</span>
                    <span className="text-right">
                      <Link
                        href={`/orders/${o.id.replace("#", "")}`}
                        className="rounded-[9px] border border-[#F2E4E7] bg-white px-[13px] py-[7px] text-xs font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                      >
                        View
                      </Link>
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
            {/* Cố ý KHÔNG đổi theo tháng: đây là hàng đợi việc phải xử lý ngay,
                tháng cũ thì không còn gì "đang chờ" cả. */}
            <div className="mb-1 text-[15px] font-extrabold text-[#1A1013]">Pending actions</div>
            <div className="mb-4 text-[11.5px] font-medium text-[#9B848B]">Live queue · not tied to the month</div>
            <div className="flex flex-col gap-[11px]">
              {PENDING_ACTIONS.map((p) => (
                <Link
                  key={p.label}
                  href={p.href}
                  className="flex items-center gap-3 rounded-xl bg-[#FDF7F8] p-[13px_14px] hover:bg-[#FBEAEE]"
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-[9px] bg-[#F6C9D4] text-[13px] font-extrabold text-[#B81C54]">
                    {p.count}
                  </span>
                  <span className="flex-1 text-[13px] font-semibold leading-tight text-[#3F2A31]">{p.label}</span>
                  <span className="font-bold text-[#E0356F]">›</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
            <div className="mb-1 flex items-baseline">
              <span className="text-[15px] font-extrabold text-[#1A1013]">Top customers</span>
              <Link href="/customers" className="ml-auto text-[12.5px] font-semibold">
                See all
              </Link>
            </div>
            <div className="mb-4 text-[11.5px] font-medium text-[#9B848B]">{month.label}</div>
            <div className="flex flex-col gap-[14px]">
              {month.topCustomers.map((c) => (
                <div key={c.name} className="flex items-center gap-[11px]">
                  <span className="block h-8 w-8 flex-none rounded-full bg-[#F1DDE1]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-[#1A1013]">{c.name}</span>
                    <span className="block text-[11.5px] font-medium text-[#8C7178]">{c.orders} orders</span>
                  </span>
                  <span className="text-[13px] font-bold text-[#E0356F]">{c.spend}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
            <div className="mb-1 text-[15px] font-extrabold text-[#1A1013]">Best sellers</div>
            <div className="mb-4 text-[11.5px] font-medium text-[#9B848B]">{month.label}</div>
            <div className="flex flex-col gap-[13px]">
              {month.bestSellers.map((b) => (
                <div key={b.name} className="flex items-center gap-[11px]">
                  <span
                    className="block h-[34px] w-[34px] flex-none rounded-[9px]"
                    style={{
                      background:
                        "repeating-linear-gradient(45deg,#F3E2E5 0 6px,#FAF2F3 6px 12px)",
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-[#1A1013]">{b.name}</span>
                    <span className="block text-[11.5px] font-medium text-[#8C7178]">
                      {b.sales} sold
                      {/* Bán chạy một tháng khác với bán chạy bền — con số này cho
                          biết sản phẩm lọt top 4 bao nhiêu tháng trong 12 tháng. */}
                      <span className="ml-1.5 rounded-full bg-[#FBEAEE] px-1.5 py-0.5 text-[10.5px] font-bold text-[#B81C54]">
                        top 4 · {b.monthsInTop}/12 mo
                      </span>
                    </span>
                  </span>
                  <span className="text-[13px] font-bold text-[#1A1013]">{b.revenue}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
