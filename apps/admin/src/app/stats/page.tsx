"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import PillTabs from "@/components/PillTabs";
import { STAT_CARDS, TYPE_SHARE, BEST_TABLE, REVENUE_BARS_BY_RANGE, type RevenueRange } from "@/lib/mock-data";
import { TYPE_FACETS } from "@lumi/shared";

const RANGE_TABS: RevenueRange[] = ["30D", "90D", "6M", "1Y"];
const RANGE_LABEL: Record<RevenueRange, string> = {
  "30D": "Last 30 days",
  "90D": "Last 90 days",
  "6M": "Last 6 months",
  "1Y": "Last 12 months",
};

function toCsvValue(v: string | number) {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function exportCsv() {
  const lines: string[] = [];
  lines.push("Summary");
  lines.push(["Metric", "Value", "Change"].join(","));
  STAT_CARDS.forEach((c) => lines.push([c.label, c.value, c.delta].map(toCsvValue).join(",")));
  lines.push("");
  lines.push("Sales by product type");
  lines.push(["Type", "Revenue", "Share %"].join(","));
  TYPE_SHARE.forEach((t) => lines.push([t.name, t.value, t.pct].map(toCsvValue).join(",")));
  lines.push("");
  lines.push("Best selling products");
  lines.push(["Rank", "Product", "Brand", "Units", "Revenue", "Returns"].join(","));
  BEST_TABLE.forEach((b) =>
    lines.push([b.rank, b.name, b.brand, b.units, b.revenue, b.returns].map(toCsvValue).join(","))
  );

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "lumi-statistics.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function StatsPage() {
  const [range, setRange] = useState<RevenueRange>("1Y");
  const revenueBars = REVENUE_BARS_BY_RANGE[range];

  const typeLinks = useMemo(
    () =>
      new Map(
        TYPE_SHARE.map((t) => [
          t.name,
          TYPE_FACETS.find((f) => f.label.toLowerCase() === t.name.toLowerCase())?.value,
        ])
      ),
    []
  );

  return (
    <PageShell title="Statistics" subtitle="Revenue, best sellers and product analytics">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="text-[13px] font-semibold text-[#8C7178]">Date range</span>
        <input
          defaultValue="Jan 1 – Jan 31, 2026"
          className="w-[220px] rounded-full border border-[#F2E4E7] bg-white px-[18px] py-2.5 text-[13px] font-semibold outline-none"
        />
        <button
          onClick={exportCsv}
          className="rounded-full border border-[#F2E4E7] bg-white px-[18px] py-2.5 text-[13px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
        >
          Export CSV
        </button>
      </div>

      <div className="mb-[22px] grid grid-cols-4 gap-[18px]">
        {STAT_CARDS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-[#F2E4E7] bg-white p-[20px_22px]">
            <div className="text-[13px] font-medium text-[#8C7178]">{k.label}</div>
            <div className="mt-2 text-[26px] font-extrabold text-[#1A1013]">{k.value}</div>
            <div className="mt-1.5 text-[12.5px] font-bold" style={{ color: k.deltaFg }}>
              {k.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
          <div className="mb-5 flex items-center">
            <div>
              <div className="text-base font-extrabold text-[#1A1013]">Revenue trend</div>
              <div className="mt-0.5 text-[12px] font-medium text-[#8C7178]">{RANGE_LABEL[range]}</div>
            </div>
            <div className="ml-auto">
              <PillTabs items={RANGE_TABS} active={range} onChange={(v) => setRange(v as RevenueRange)} bordered />
            </div>
          </div>
          <div className="flex h-[180px] items-end gap-2.5">
            {revenueBars.map((b) => (
              <div key={b.label} className="group relative flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="pointer-events-none absolute -top-8 rounded-lg bg-[#1A1013] px-2.5 py-1.5 text-[11px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {b.label}: {b.value}
                </div>
                <span
                  className="block w-full rounded-t-[7px] transition-colors group-hover:bg-[#E0356F]"
                  style={{ height: `${b.heightPct}%`, background: b.isLast ? "#E0356F" : "#EEC9D4" }}
                />
                <span className="text-[10.5px] font-semibold text-[#9B848B]">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
          <div className="mb-5 text-base font-extrabold text-[#1A1013]">Sales by product type</div>
          <div className="flex flex-col gap-3.5">
            {TYPE_SHARE.map((t) => {
              const slug = typeLinks.get(t.name);
              const row = (
                <>
                  <div className="mb-[7px] flex justify-between text-[13px] font-semibold text-[#3F2A31]">
                    <span>{t.name}</span>
                    <span className="text-[#8C7178]">{t.value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#FBEAEE]">
                    <span className="block h-full rounded-full bg-[#C4677F]" style={{ width: `${t.pct}%` }} />
                  </div>
                </>
              );
              return slug ? (
                <Link
                  key={t.name}
                  href={`/products?type=${slug}`}
                  className="-m-1.5 block rounded-lg p-1.5 hover:bg-[#FDF7F8]"
                >
                  {row}
                </Link>
              ) : (
                <div key={t.name}>{row}</div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white px-6">
        <div className="grid grid-cols-[40px_1fr_120px_110px_110px] gap-3.5 border-b border-[#F4E7EA] py-4 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
          <span>#</span>
          <span>Best selling product</span>
          <span className="text-right">Units</span>
          <span className="text-right">Revenue</span>
          <span className="text-right">Returns</span>
        </div>
        {BEST_TABLE.map((b) => (
          <div
            key={b.rank}
            className="grid grid-cols-[40px_1fr_120px_110px_110px] items-center gap-3.5 border-b border-[#F8F0F2] py-3.5"
          >
            <span className="text-[13px] font-extrabold text-[#E0356F]">{b.rank}</span>
            <span className="flex items-center gap-[11px]">
              <span
                className="block h-[34px] w-[34px] flex-none rounded-[9px]"
                style={{ background: "repeating-linear-gradient(45deg,#F3E2E5 0 6px,#FAF2F3 6px 12px)" }}
              />
              <span>
                <span className="block text-[13.5px] font-bold text-[#1A1013]">{b.name}</span>
                <span className="mt-0.5 block text-[11.5px] font-medium text-[#8C7178]">{b.brand}</span>
              </span>
            </span>
            <span className="text-right text-[13.5px] font-bold text-[#1A1013]">{b.units}</span>
            <span className="text-right text-[13.5px] font-bold text-[#1A1013]">{b.revenue}</span>
            <span className="text-right text-[13px] font-semibold text-[#8C7178]">{b.returns}</span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
