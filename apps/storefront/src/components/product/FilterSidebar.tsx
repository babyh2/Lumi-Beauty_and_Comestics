import BrandFilter from "./BrandFilter";
import CategoryFilter from "./CategoryFilter";
import PriceRangeSlider from "./PriceRangeSlider";
import RatingFilter from "./RatingFilter";
import ColorFilter from "./ColorFilter";
import TagFilter from "./TagFilter";
import { PRICE_BOUNDS, type FacetCount } from "@/lib/catalog";

export interface FilterState {
  brands: string[];
  types: string[];
  tags: string[];
  shades: string[];
  priceMin: number;
  priceMax: number;
  ratingMin: number;
}

export interface CatalogFacets {
  brands: FacetCount[];
  types: FacetCount[];
  tags: FacetCount[];
}

export default function FilterSidebar({
  filters,
  facets,
  onChange,
  onClearAll,
}: {
  filters: FilterState;
  facets: CatalogFacets;
  onChange: (patch: Partial<FilterState>) => void;
  onClearAll: () => void;
}) {
  return (
    <aside className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
      <div className="mb-[22px] flex items-baseline justify-between">
        <span className="text-[19px] font-extrabold text-[#1A1013]">Filters</span>
        <button onClick={onClearAll} className="text-[13px] font-semibold text-[#E0356F]">
          Clear all
        </button>
      </div>
      <PriceRangeSlider
        bounds={PRICE_BOUNDS}
        valueMin={filters.priceMin}
        valueMax={filters.priceMax}
        onChange={(min, max) => onChange({ priceMin: min, priceMax: max })}
      />
      <BrandFilter facets={facets.brands} selected={filters.brands} onChange={(brands) => onChange({ brands })} />
      <CategoryFilter facets={facets.types} selected={filters.types} onChange={(types) => onChange({ types })} />
      <ColorFilter selected={filters.shades} onChange={(shades) => onChange({ shades })} />
      <RatingFilter value={filters.ratingMin} onChange={(ratingMin) => onChange({ ratingMin })} />
      <TagFilter facets={facets.tags} selected={filters.tags} onChange={(tags) => onChange({ tags })} />
    </aside>
  );
}
