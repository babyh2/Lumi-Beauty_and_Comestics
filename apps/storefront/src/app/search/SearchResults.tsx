"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PageBack from "@/components/layout/PageBack";
import ProductGrid from "@/components/product/ProductGrid";
import { queryProducts, type CatalogResult } from "@/lib/catalog";

const RECENT_SEARCHES = ["lipstick", "foundation", "mascara", "cruelty free"];

export default function SearchResults() {
  const router = useRouter();
  const params = useSearchParams();
  const q = params.get("q")?.trim();

  const [draft, setDraft] = useState(q ?? "");
  const [result, setResult] = useState<CatalogResult>({
    items: [],
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => setDraft(q ?? ""), [q]);

  useEffect(() => {
    let cancelled = false;

    const loadResults = async () => {
      setLoading(true);
      const nextResult = await queryProducts({ q, perPage: 48 });

      if (!cancelled) {
        setResult(nextResult);
        setLoading(false);
      }
    };

    void loadResults();

    return () => {
      cancelled = true;
    };
  }, [q]);

  const submit = (value: string) => {
    const next = value.trim();
    router.push(next ? `/search?q=${encodeURIComponent(next)}` : "/search");
  };

  return (
    <div className="mx-auto max-w-[1360px]">
      {/* Mobile search bar — on desktop the header's own search box covers this. */}
      <div className="mb-4 flex items-center gap-2.5 md:hidden">
        <PageBack href="/products" label="Back" variant="icon" />
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit(draft)}
          placeholder="Search products…"
          autoFocus={!q}
          className="min-w-0 flex-1 rounded-full bg-[#F6EEEF] px-4 py-2.5 text-[13px] text-[#1A1013]"
          style={{ outline: "none" }}
        />
        <button
          onClick={() => {
            setDraft("");
            submit("");
          }}
          className="flex-none text-[13px] font-semibold text-[#E0356F]"
        >
          Clear
        </button>
      </div>

      <div className="mb-2.5 hidden text-sm font-medium text-[#7C6670] md:block">Search results for</div>
      <h1 className="mb-2 text-[22px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:mb-2.5 sm:text-4xl">
        “{q || "all products"}”
      </h1>
      <p className="mb-4 text-[13px] font-medium text-[#7C6670] sm:mb-[26px] sm:text-[15px]">
        {result.total} products found
      </p>
      <div className="-mx-6 mb-5 flex gap-2.5 overflow-x-auto px-6 sm:mx-0 sm:mb-7 sm:flex-wrap sm:px-0">
        <span className="flex-none self-center text-[12.5px] font-semibold text-[#6B4F58] sm:text-[13px]">
          Recent:
        </span>
        {RECENT_SEARCHES.map((r) => (
          <a
            key={r}
            href={`/search?q=${encodeURIComponent(r)}`}
            className="flex-none whitespace-nowrap rounded-full border border-[#EFDCE1] px-[15px] py-2 text-[12.5px] font-semibold text-[#6F5A63] hover:border-[#E85D93] hover:text-[#E0356F] sm:text-[13px]"
          >
            {r}
          </a>
        ))}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#F2E4E7] p-10 text-center text-[#6F5A63] sm:p-14">
          Loading products…
        </div>
      ) : result.items.length === 0 ? (
        <div className="rounded-2xl border border-[#F2E4E7] p-10 text-center text-[#6F5A63] sm:p-14">
          No products matched “{q}”. Try a different brand, shade or product type.
        </div>
      ) : (
        <ProductGrid products={result.items} />
      )}
    </div>
  );
}
