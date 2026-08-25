"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import Badge from "@/components/Badge";
import { ALL_PRODUCTS, BRAND_FACETS, TYPE_FACETS, formatPrice } from "@lumi/shared";

const PER_PAGE = 8;

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsView />
    </Suspense>
  );
}

function ProductsView() {
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [brand, setBrand] = useState("");
  const [type, setType] = useState(searchParams.get("type") ?? "");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const urlQ = searchParams.get("q");
    if (urlQ) setQ(urlQ);
    const urlType = searchParams.get("type");
    if (urlType) setType(urlType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ALL_PRODUCTS.filter((p) => {
      if (deletedIds.has(p.id)) return false;
      if (needle && !p.name.toLowerCase().includes(needle) && !p.brand.toLowerCase().includes(needle)) return false;
      if (brand && p.brandSlug !== brand) return false;
      if (type && p.productTypeSlug !== type) return false;
      if (status === "active" && p.inStock === 0) return false;
      if (status === "inactive" && p.inStock !== 0) return false;
      return true;
    });
  }, [q, brand, type, status, deletedIds]);

  const removeProduct = (id: string, name: string) => {
    if (window.confirm(`Remove "${name}" from the catalog? This only affects your local session.`)) {
      setDeletedIds((prev) => new Set(prev).add(id));
    }
  };

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <PageShell title="Products" subtitle={`${ALL_PRODUCTS.length} products · ${BRAND_FACETS.length} brands`}>
      <div className="mb-5 flex flex-wrap items-center gap-3.5">
        <div className="flex w-[320px] items-center gap-2.5 rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] focus-within:border-[#E0356F] focus-within:ring-2 focus-within:ring-[#E0356F]/20">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A9949A" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4.3-4.3" />
          </svg>
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${ALL_PRODUCTS.length} products`}
            className="flex-1 border-0 bg-transparent text-[13.5px]"
            style={{ outline: "none" }}
          />
        </div>
        <select
          value={brand}
          onChange={(e) => {
            setBrand(e.target.value);
            setPage(1);
          }}
          className="rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] text-[13px] font-semibold"
        >
          <option value="">All brands</option>
          {BRAND_FACETS.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
          className="rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] text-[13px] font-semibold"
        >
          <option value="">All types</option>
          {TYPE_FACETS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] text-[13px] font-semibold"
        >
          <option value="">Status: all</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <Link
          href="/products/new"
          className="ml-auto rounded-full bg-[#E0356F] px-[22px] py-3 text-[13.5px] font-bold text-white hover:bg-[#B81C54]"
        >
          + Add product
        </Link>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white">
        <div className="px-6">
          <div className="grid grid-cols-[56px_1fr_120px_110px_90px_80px_110px] gap-3.5 border-b border-[#F4E7EA] py-4 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
            <span />
            <span>Product</span>
            <span>Type</span>
            <span className="text-right">Price</span>
            <span className="text-right">Stock</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>
          {pageItems.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#8C7178]">No products match these filters.</div>
          ) : (
            pageItems.map((p) => {
              const inactive = p.inStock === 0;
              return (
                <div
                  key={p.id}
                  className="grid grid-cols-[56px_1fr_120px_110px_90px_80px_110px] items-center gap-3.5 border-b border-[#F8F0F2] py-3.5"
                >
                  <span
                    className="block h-11 w-11 rounded-[10px]"
                    style={{ background: `url(${p.thumbnail}) center/cover, repeating-linear-gradient(45deg,#F3E2E5 0 6px,#FAF2F3 6px 12px)` }}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-[#1A1013]">{p.name}</span>
                    <span className="mt-0.5 block text-xs font-medium text-[#8C7178]">
                      {p.brand} · SKU LB-{p.id}
                    </span>
                  </span>
                  <span className="text-[13px] font-medium text-[#7C6670]">{p.productType}</span>
                  <span className="text-right text-sm font-bold text-[#1A1013]">{formatPrice(p.price)}</span>
                  <span
                    className="text-right text-[13px] font-semibold"
                    style={{ color: inactive ? "#A03A52" : p.inStock < 15 ? "#9A6B12" : "#2E1B23" }}
                  >
                    {p.inStock}
                  </span>
                  <span>
                    <Badge tone={inactive ? "grey" : "green"}>{inactive ? "Inactive" : "Active"}</Badge>
                  </span>
                  <span className="flex justify-end gap-[7px] text-right">
                    <Link
                      href={`/products/${p.id}/edit`}
                      className="rounded-[9px] border border-[#F2E4E7] bg-white px-[11px] py-[7px] text-[11.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => removeProduct(p.id, p.name)}
                      className="rounded-[9px] border border-[#F2E4E7] bg-white px-[11px] py-[7px] text-[11.5px] font-bold text-[#8C7178] hover:bg-[#FBEAEE] hover:text-[#A03A52]"
                    >
                      Del
                    </button>
                  </span>
                </div>
              );
            })
          )}
        </div>
        <div className="flex items-center gap-2 p-[18px_24px]">
          <span className="text-[13px] font-medium text-[#8C7178]">
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * PER_PAGE + 1}–
            {Math.min(safePage * PER_PAGE, filtered.length)} of {filtered.length}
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
      </div>
    </PageShell>
  );
}
