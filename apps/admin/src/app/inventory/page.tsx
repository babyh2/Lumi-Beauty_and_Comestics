"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Badge from "@/components/Badge";
import { ALL_PRODUCTS, outOfStockCount, lowStockCount } from "@lumi/shared";

const PER_PAGE = 8;

export default function InventoryPage() {
  const [page, setPage] = useState(1);
  const [qtyInputs, setQtyInputs] = useState<Record<string, string>>({});
  const [restocked, setRestocked] = useState<Record<string, number>>({});

  const sorted = useMemo(() => [...ALL_PRODUCTS].sort((a, b) => a.inStock - b.inStock), []);
  const outOfStock = useMemo(outOfStockCount, []);
  const lowStock = useMemo(() => lowStockCount(), []);

  const restock = (id: string) => {
    const add = parseInt(qtyInputs[id] ?? "", 10);
    if (!add || add <= 0) return;
    setRestocked((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + add }));
    setQtyInputs((prev) => ({ ...prev, [id]: "" }));
  };

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <PageShell title="Inventory" subtitle="Stock on hand, incoming shipments and restock alerts">
      <div className="mb-[22px] grid grid-cols-4 gap-[18px]">
        <div className="rounded-2xl border border-[#F2E4E7] bg-white p-[20px_22px]">
          <div className="text-[13px] font-medium text-[#8C7178]">Total SKUs</div>
          <div className="mt-2 text-[26px] font-extrabold text-[#1A1013]">{ALL_PRODUCTS.length}</div>
        </div>
        <div className="rounded-2xl border border-[#F2E4E7] bg-white p-[20px_22px]">
          <div className="text-[13px] font-medium text-[#8C7178]">Out of stock</div>
          <div className="mt-2 text-[26px] font-extrabold text-[#A03A52]">{outOfStock}</div>
        </div>
        <div className="rounded-2xl border border-[#F2E4E7] bg-white p-[20px_22px]">
          <div className="text-[13px] font-medium text-[#8C7178]">Low stock (&lt;15)</div>
          <div className="mt-2 text-[26px] font-extrabold text-[#9A6B12]">{lowStock}</div>
        </div>
        <div className="rounded-2xl border border-[#F2E4E7] bg-white p-[20px_22px]">
          <div className="text-[13px] font-medium text-[#8C7178]">Incoming units</div>
          <div className="mt-2 text-[26px] font-extrabold text-[#1A1013]">350</div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white px-6">
        <div className="grid grid-cols-[1fr_100px_90px_90px_100px_110px_150px] gap-3.5 border-b border-[#F4E7EA] py-4 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
          <span>Product</span>
          <span className="text-right">Stock</span>
          <span className="text-right">Incoming</span>
          <span className="text-right">Sold/30d</span>
          <span>Status</span>
          <span className="text-right">Restock</span>
          <span />
        </div>
        {pageItems.map((p) => {
          const effectiveStock = p.inStock + (restocked[p.id] ?? 0);
          const tone = effectiveStock === 0 ? "rose" : effectiveStock < 15 ? "amber" : "green";
          const status = effectiveStock === 0 ? "Out of stock" : effectiveStock < 15 ? "Low stock" : "In stock";
          return (
            <div
              key={p.id}
              className="grid grid-cols-[1fr_100px_90px_90px_100px_110px_150px] items-center gap-3.5 border-b border-[#F8F0F2] py-3.5"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className="block h-10 w-10 flex-none rounded-[10px] bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.thumbnail})` }}
                />
                <span className="min-w-0">
                  <span className="block truncate text-[13.5px] font-bold text-[#1A1013]">{p.name}</span>
                  <span className="mt-0.5 block text-[11.5px] font-medium text-[#8C7178]">
                    {p.brand} · SKU LB-{p.id}
                  </span>
                </span>
              </span>
              <span className="text-right text-sm font-extrabold text-[#1A1013]">
                {effectiveStock}
                {restocked[p.id] ? <span className="ml-1 text-[11px] font-bold text-[#178A4C]">+{restocked[p.id]}</span> : null}
              </span>
              <span className="text-right text-[13px] font-semibold text-[#3F8A63]">0</span>
              <span className="text-right text-[13px] font-medium text-[#7C6670]">
                {Math.max(0, 60 - p.inStock) % 90}
              </span>
              <span>
                <Badge tone={tone}>{status}</Badge>
              </span>
              <span className="text-right">
                <input
                  value={qtyInputs[p.id] ?? ""}
                  onChange={(e) => setQtyInputs((prev) => ({ ...prev, [p.id]: e.target.value.replace(/\D/g, "") }))}
                  onKeyDown={(e) => e.key === "Enter" && restock(p.id)}
                  placeholder="+ qty"
                  className="w-[70px] rounded-[9px] border border-[#F2E4E7] px-2.5 py-[7px] text-right text-[12.5px] outline-none"
                />
              </span>
              <span className="text-right">
                <button
                  onClick={() => restock(p.id)}
                  className="rounded-[9px] border border-[#F2E4E7] bg-white px-[13px] py-[7px] text-[11.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                >
                  Restock
                </button>
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 p-[18px_0_0]">
        <span className="text-[13px] font-medium text-[#8C7178]">
          Showing {(safePage - 1) * PER_PAGE + 1}–{Math.min(safePage * PER_PAGE, sorted.length)} of {sorted.length}
        </span>
        <span className="ml-auto flex gap-1.5">
          <button
            onClick={() => setPage((n) => Math.max(1, n - 1))}
            disabled={safePage <= 1}
            className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-[#F2E4E7] text-[#6F5A63] disabled:opacity-40"
          >
            ‹
          </button>
          <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-[#E0356F] text-[13px] font-bold text-white">
            {safePage}
          </span>
          <span className="grid h-[34px] place-items-center px-2 text-[13px] font-medium text-[#8C7178]">
            of {totalPages}
          </span>
          <button
            onClick={() => setPage((n) => Math.min(totalPages, n + 1))}
            disabled={safePage >= totalPages}
            className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-[#F2E4E7] text-[#6F5A63] disabled:opacity-40"
          >
            ›
          </button>
        </span>
      </div>
    </PageShell>
  );
}
