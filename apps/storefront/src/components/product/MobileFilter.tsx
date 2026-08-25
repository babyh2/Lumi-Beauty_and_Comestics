"use client";

import { useState } from "react";
import Sheet from "@/components/common/Sheet";
import PriceRangeSlider from "./PriceRangeSlider";
import BrandFilter from "./BrandFilter";
import ColorFilter from "./ColorFilter";
import RatingFilter from "./RatingFilter";
import TagFilter from "./TagFilter";
import { SORT_OPTIONS } from "./SortDropdown";
import type { FilterState, CatalogFacets } from "./FilterSidebar";
import { PRICE_BOUNDS } from "@/lib/catalog";

function countActive(f: FilterState) {
  return (
    f.brands.length +
    f.types.length +
    f.tags.length +
    f.shades.length +
    (f.priceMin !== PRICE_BOUNDS.min || f.priceMax !== PRICE_BOUNDS.max ? 1 : 0) +
    (f.ratingMin ? 1 : 0)
  );
}

const PILL = "flex-none whitespace-nowrap rounded-full px-[15px] py-2.5 text-[12.5px] font-semibold";

export default function MobileFilters({
  filters,
  onChange,
  onClearAll,
  sort,
  onSortChange,
  total,
  facets,
}: {
  filters: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
  onClearAll: () => void;
  sort: string;
  onSortChange: (value: string) => void;
  total: number;
  facets: CatalogFacets;
}) {
  const [sheet, setSheet] = useState<null | "filters" | "more" | "sort">(null);
  const active = countActive(filters);

  const toggleType = (value: string) =>
    onChange({
      types: filters.types.includes(value)
        ? filters.types.filter((v) => v !== value)
        : [...filters.types, value],
    });

  const cta = (label: string) => (
    <button
      onClick={() => setSheet(null)}
      className="w-full rounded-full bg-[#E0356F] py-[15px] text-center text-[14.5px] font-bold text-white"
    >
      {label}
    </button>
  );

  return (
    <div className="lg:hidden">
      <div className="-mx-6 flex gap-2.5 overflow-x-auto px-6 pb-1 sm:-mx-10 sm:px-10">
        <button
          onClick={() => setSheet("filters")}
          className={`${PILL} ${
            active > 0 ? "bg-[#E0356F] text-white" : "border border-[#EFDCE1] bg-white text-[#6F5A63]"
          }`}
        >
          Filters{active > 0 ? ` · ${active}` : ""}
        </button>
        <button
          onClick={() => setSheet("sort")}
          className={`${PILL} border border-[#EFDCE1] bg-white text-[#6F5A63]`}
        >
          {sort} ▾
        </button>
        {active > 0 ? (
          <button
            onClick={onClearAll}
            className={`${PILL} border border-transparent bg-[#FBEAEE] text-[#B81C54]`}
          >
            Clear all
          </button>
        ) : null}
      </div>

      {/* Filters — bottom sheet */}
      <Sheet
        open={sheet === "filters"}
        onClose={() => setSheet(null)}
        title="Filters"
        headerRight={
          <button onClick={onClearAll} className="text-[12.5px] font-bold text-[#E0356F]">
            Clear all
          </button>
        }
        footer={cta(`Show ${total} products`)}
      >
        <div className="[&>div:first-child]:border-t-0">
          <PriceRangeSlider
            bounds={PRICE_BOUNDS}
            valueMin={filters.priceMin}
            valueMax={filters.priceMax}
            onChange={(min, max) => onChange({ priceMin: min, priceMax: max })}
          />
        </div>

        <div className="border-t border-[#F4E7EA] py-5">
          <div className="mb-3.5 text-sm font-bold text-[#1A1013]">Product type</div>
          <div className="flex flex-wrap gap-2">
            {facets.types.map((t) => {
              const on = filters.types.includes(t.value);
              return (
                <button
                  key={t.value}
                  onClick={() => toggleType(t.value)}
                  className="rounded-full border px-3.5 py-[9px] text-xs font-semibold"
                  style={
                    on
                      ? { borderColor: "#E0356F", background: "#FBEAEE", color: "#8C3A53" }
                      : { borderColor: "#EFDCE1", background: "#fff", color: "#6F5A63" }
                  }
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setSheet("more")}
          className="flex w-full items-center justify-between border-t border-[#F4E7EA] py-[18px] text-left"
        >
          <span className="text-sm font-bold text-[#1A1013]">More filters</span>
          <span className="text-xs font-medium text-[#7C6670]">Brand · Shade · Rating · Tags ›</span>
        </button>
      </Sheet>

      {/* More filters — full screen */}
      <Sheet
        open={sheet === "more"}
        onClose={() => setSheet("filters")}
        title="More filters"
        variant="full"
        headerRight={
          <button onClick={onClearAll} className="text-[12.5px] font-bold text-[#E0356F]">
            Clear all
          </button>
        }
        footer={cta("Apply filters")}
      >
        <div className="[&>div:first-child]:border-t-0 pb-2">
          <BrandFilter
            facets={facets.brands}
            selected={filters.brands}
            onChange={(brands) => onChange({ brands })}
          />
          <ColorFilter selected={filters.shades} onChange={(shades) => onChange({ shades })} />
          <RatingFilter value={filters.ratingMin} onChange={(ratingMin) => onChange({ ratingMin })} />
          <TagFilter facets={facets.tags} selected={filters.tags} onChange={(tags) => onChange({ tags })} />
        </div>
      </Sheet>

      {/* Sort — bottom sheet */}
      <Sheet open={sheet === "sort"} onClose={() => setSheet(null)} title="Sort by">
        <div className="flex flex-col pb-5">
          {SORT_OPTIONS.map((option) => {
            const on = option === sort;
            return (
              <button
                key={option}
                onClick={() => {
                  onSortChange(option);
                  setSheet(null);
                }}
                className="flex items-center justify-between border-b border-[#F6EDEF] py-[15px] text-left text-[14.5px] font-semibold last:border-b-0"
                style={{ color: on ? "#B81C54" : "#3B2229" }}
              >
                {option}
                {on ? <span className="text-base">✓</span> : null}
              </button>
            );
          })}
        </div>
      </Sheet>
    </div>
  );
}
