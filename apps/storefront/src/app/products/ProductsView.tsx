"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PageBack from "@/components/layout/PageBack";
import FilterSidebar, { type FilterState } from "@/components/product/FilterSidebar";
import MobileFilters from "@/components/product/MobileFilters";
import ProductGrid from "@/components/product/ProductGrid";
import SortDropdown from "@/components/product/SortDropdown";
import Pagination from "@/components/common/Pagination";
import {
  queryProducts,
  PRICE_BOUNDS,
  BRAND_FACETS,
  TYPE_FACETS,
  TAG_FACETS,
  type CatalogResult,
} from "@/lib/catalog";
import { apiClient } from "@lumi/shared";

function parseList(v: string | null): string[] {
  return v ? v.split(",").filter(Boolean) : [];
}

export default function ProductsView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const filters: FilterState = {
    brands: parseList(params.get("brand")),
    types: parseList(params.get("type")),
    tags: parseList(params.get("tag")),
    shades: parseList(params.get("shade")),
    priceMin: params.get("price_min") ? Number(params.get("price_min")) : PRICE_BOUNDS.min,
    priceMax: params.get("price_max") ? Number(params.get("price_max")) : PRICE_BOUNDS.max,
    ratingMin: params.get("rating") ? Number(params.get("rating")) : 0,
  };
  const sort = params.get("sort") ?? "Most popular";
  const page = params.get("page") ? Number(params.get("page")) : 1;

  const [result, setResult] = useState<CatalogResult>({
    items: [],
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [facets, setFacets] = useState({
    brands: BRAND_FACETS,
    types: TYPE_FACETS,
    tags: TAG_FACETS,
  });

  useEffect(() => {
    let cancelled = false;

    const loadFacets = async () => {
      try {
        const filters = await apiClient.products.getFilters();
        if (!cancelled && filters) {
          setFacets({
            brands: (filters.brands || []).map((b) => ({ value: b.slug, label: b.name, count: b.count })),
            types: (filters.product_types || []).map((t) => ({ value: t.slug, label: t.name, count: t.count })),
            tags: (filters.tags || []).map((t) => ({ value: t.name.toLowerCase(), label: t.name, count: t.count })),
          });
        }
      } catch (error) {
        console.error("Failed to load facets:", error);
      }
    };

    if (process.env.NEXT_PUBLIC_USE_API === "true") {
      void loadFacets();
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setLoading(true);

      const nextResult = await queryProducts({
        brands: filters.brands,
        types: filters.types,
        tags: filters.tags,
        shades: filters.shades,
        priceMin: filters.priceMin,
        priceMax: filters.priceMax,
        ratingMin: filters.ratingMin || undefined,
        sort,
        page,
        perPage: 24,
      });

      if (!cancelled) {
        setResult(nextResult);
        setLoading(false);
      }
    };

    void loadProducts();

    return () => {
      cancelled = true;
    };
  }, [
    filters.brands.join(","),
    filters.types.join(","),
    filters.tags.join(","),
    filters.shades.join(","),
    filters.priceMin,
    filters.priceMax,
    filters.ratingMin,
    sort,
    page,
  ]);

  const setParams = (patch: Record<string, string | null>, resetPage = true) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v == null || v === "") next.delete(k);
      else next.set(k, v);
    }
    if (resetPage) next.delete("page");
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const onFilterChange = (patch: Partial<FilterState>) => {
    const merged = { ...filters, ...patch };
    setParams({
      brand: merged.brands.join(",") || null,
      type: merged.types.join(",") || null,
      tag: merged.tags.join(",") || null,
      shade: merged.shades.join(",") || null,
      price_min: merged.priceMin !== PRICE_BOUNDS.min ? String(merged.priceMin) : null,
      price_max: merged.priceMax !== PRICE_BOUNDS.max ? String(merged.priceMax) : null,
      rating: merged.ratingMin ? String(merged.ratingMin) : null,
    });
  };

  const clearAll = () => router.push(pathname, { scroll: false });

  // Filters/sort use scroll:false so adjusting them mid-list doesn't jerk you
  // back up. Page changes are different — a new page is a new list, so it
  // should read from the top like turning a physical page would.
  const goToPage = (p: number) => {
    setParams({ page: String(p) }, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeChips = [
    ...filters.brands.map((v) => ({
      key: `brand:${v}`,
      label: facets.brands.find((b) => b.value === v)?.label ?? v,
      onRemove: () => onFilterChange({ brands: filters.brands.filter((x) => x !== v) }),
    })),
    ...filters.types.map((v) => ({
      key: `type:${v}`,
      label: facets.types.find((t) => t.value === v)?.label ?? v,
      onRemove: () => onFilterChange({ types: filters.types.filter((x) => x !== v) }),
    })),
    ...filters.tags.map((v) => ({
      key: `tag:${v}`,
      label: facets.tags.find((t) => t.value === v)?.label ?? v,
      onRemove: () => onFilterChange({ tags: filters.tags.filter((x) => x !== v) }),
    })),
    ...filters.shades.map((v) => ({
      key: `shade:${v}`,
      label: v,
      onRemove: () => onFilterChange({ shades: filters.shades.filter((x) => x !== v) }),
    })),
    ...(filters.priceMin !== PRICE_BOUNDS.min || filters.priceMax !== PRICE_BOUNDS.max
      ? [
          {
            key: "price",
            label: `Price: $${filters.priceMin} – $${filters.priceMax}`,
            onRemove: () => onFilterChange({ priceMin: PRICE_BOUNDS.min, priceMax: PRICE_BOUNDS.max }),
          },
        ]
      : []),
    ...(filters.ratingMin
      ? [
          {
            key: "rating",
            label: `${filters.ratingMin}★ & up`,
            onRemove: () => onFilterChange({ ratingMin: 0 }),
          },
        ]
      : []),
  ];

  return (
    <div className="bg-white">
      <div className="px-6 pb-7 pt-6 sm:px-10 sm:pb-[46px] sm:pt-[34px]" style={{ background: "linear-gradient(180deg,#FBE3E8,#FDF3F4)" }}>
        <div className="mx-auto max-w-[1360px]">
          <Breadcrumb
            className="mb-3 hidden sm:mb-[18px] md:block"
            items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "All makeup" }]}
          />
          {/* Breadcrumb covers "up" from md, so only the mobile arrow here. */}
          <div className="mb-2 flex items-center gap-2 sm:mb-3">
            <PageBack href="/" label="Home" variant="mobile-only" />
            <h1 className="text-[26px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#1A1013] sm:text-[44px]">
              All <span className="text-[#E0356F]">makeup</span>
            </h1>
          </div>
          <p className="text-[13px] text-[#6F5A63] sm:text-base">
            {result.total} products found · Free shipping over $50 · Cruelty-free filters available
          </p>
        </div>
      </div>

      <div className="mx-auto grid grid-cols-1 items-start gap-8 max-w-[1360px] px-6 py-5 sm:px-10 sm:py-8 lg:grid-cols-[288px_1fr] lg:py-10">
        <div className="hidden lg:block">
          <FilterSidebar filters={filters} facets={facets} onChange={onFilterChange} onClearAll={clearAll} />
        </div>

        <div>
          <MobileFilters
            filters={filters}
            facets={facets}
            onChange={onFilterChange}
            onClearAll={clearAll}
            sort={sort}
            onSortChange={(v) => setParams({ sort: v })}
            total={result.total}
          />

          <div className="mb-4 mt-3 flex flex-wrap items-center gap-3 sm:mb-[22px] lg:mt-0">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                onClick={chip.onRemove}
                className="hidden rounded-full bg-[#FBEAEE] px-3.5 py-2 text-xs font-semibold text-[#B81C54] lg:block"
              >
                {chip.label} ✕
              </button>
            ))}
            <span className="ml-0 text-[12.5px] font-medium text-[#6F5A63] sm:text-sm lg:ml-auto">
              Showing{" "}
              <strong className="text-[#1A1013]">
                {result.total === 0 ? 0 : (result.page - 1) * 24 + 1}–{Math.min(result.page * 24, result.total)}
              </strong>{" "}
              of {result.total}
            </span>
            <div className="hidden lg:block">
              <SortDropdown value={sort} onChange={(v) => setParams({ sort: v })} />
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-[#F2E4E7] p-14 text-center text-[#6F5A63]">
              Loading products…
            </div>
          ) : result.items.length === 0 ? (
            <div className="rounded-2xl border border-[#F2E4E7] p-14 text-center text-[#6F5A63]">
              No products match these filters. Try clearing a few.
            </div>
          ) : (
            <ProductGrid products={result.items} columns={3} showQuickAdd />
          )}

          {!loading && (
            <Pagination page={result.page} totalPages={result.totalPages} onPageChange={goToPage} />
          )}
        </div>
      </div>
    </div>
  );
}
