import { BRAND_FACETS } from "@/lib/catalog";
import BrandCard from "@/components/brand/BrandCard";
import PageBack from "@/components/layout/PageBack";

export default function BrandsPage() {
  return (
    <div className="bg-white">
      <div
        className="px-6 pb-6 pt-6 sm:px-10 sm:pb-[52px] sm:pt-11"
        style={{ background: "linear-gradient(180deg,#FBE3E8,#FDF3F4)" }}
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-1.5 flex items-center gap-2 sm:mb-3">
            <PageBack href="/" label="Home" variant="mobile-only" />
            <h1 className="text-[26px] font-extrabold tracking-[-0.025em] text-[#1A1013] sm:text-[44px]">
              All <span className="text-[#E0356F]">brands</span>
            </h1>
          </div>
          <p className="text-[13px] text-[#6F5A63] sm:text-base">{BRAND_FACETS.length} brands · browse by name</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1360px] px-6 py-5 pb-14 sm:px-10 sm:py-9 sm:pb-20">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {BRAND_FACETS.map((b) => (
            <BrandCard key={b.value} name={b.label} count={b.count} slug={b.value} variant="detailed" />
          ))}
        </div>
      </div>
    </div>
  );
}
