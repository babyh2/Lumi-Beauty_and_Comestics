import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import StarRating from "@/components/common/StarRating";

export default function ProductInfo({ product }: { product: Product }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E0356F] sm:text-[13px]">
        {product.brand}
      </div>
      <h1 className="my-2 text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1A1013] sm:my-2.5 sm:text-[38px] sm:leading-[1.15]">
        {product.name}
      </h1>
      <div className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-[22px] sm:gap-3">
        <StarRating rating={product.rating} />
        {product.rating != null ? (
          <a href="#reviews" className="text-sm font-medium text-[#E0356F]">
            See reviews
          </a>
        ) : null}
        <span className="block h-3.5 w-px bg-[#EADADE]" />
        <span className="text-sm font-medium text-[#3F8A63]">In stock ({product.inStock})</span>
      </div>

      <div className="mb-5 flex flex-wrap items-baseline gap-2.5 sm:mb-[26px] sm:gap-3">
        <span className="text-[27px] font-extrabold text-[#1A1013] sm:text-[34px]">{formatPrice(product.price)}</span>
        {product.compareAtPrice ? (
          <>
            <span className="text-sm font-medium text-[#A9949A] line-through sm:text-[17px]">
              {formatPrice(product.compareAtPrice)}
            </span>
            <span className="rounded-full bg-[#FBEAEE] px-[11px] py-[5px] text-xs font-bold text-[#B81C54]">
              −{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
            </span>
          </>
        ) : null}
      </div>

      <p className="mb-5 line-clamp-3 max-w-[520px] text-[13.5px] leading-[1.7] text-[#5B444C] sm:mb-7 sm:text-[15px]">
        {product.description}
      </p>
    </div>
  );
}
