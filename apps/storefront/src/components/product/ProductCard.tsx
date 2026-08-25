"use client";

import { useRouter } from "next/navigation";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import ProductImage from "./ProductImage";
import StarRating from "@/components/common/StarRating";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";
import ColorDots from "./ColorDots";

const BAG_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M6 8h12l-1 11H7L6 8z" />
    <path d="M9.2 8V6.4a2.8 2.8 0 015.6 0V8" />
  </svg>
);

export default function ProductCard({
  product,
  showRating = true,
  showWishlist = false,
  showQuickAdd = false,
}: {
  product: Product;
  showRating?: boolean;
  showWishlist?: boolean;
  showQuickAdd?: boolean;
}) {
  const router = useRouter();
  const go = () => router.push(`/products/${product.id}`);
  const color = product.colors[0];

  return (
    <div
      onClick={go}
      className="group cursor-pointer overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white shadow-[0_2px_10px_rgba(46,27,35,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(46,27,35,0.16)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <ProductImage src={product.image} alt={product.name} className="h-full w-full" fit="contain" zoomOnHover />
        {product.compareAtPrice ? (
          <span
            className="absolute top-3 rounded-full bg-[#E0356F] px-[11px] py-1.5 text-[11px] font-extrabold text-white"
            style={{ right: showWishlist ? 48 : 10 }}
          >
            -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
          </span>
        ) : null}
        {showWishlist ? (
          <WishlistButton
            productId={product.id}
            productName={product.name}
            stopPropagation
            className="absolute right-2.5 top-2.5 !border-transparent shadow-[0_2px_7px_rgba(46,27,35,0.12)]"
          />
        ) : null}
        {showQuickAdd ? (
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <AddToCartButton
              productId={product.id}
              brand={product.brand}
              name={product.name}
              price={product.price}
              shade={color?.name ?? "Default"}
              hex={color?.hex ?? "#E0356F"}
              image={product.image}
              label="Quick Add"
              variant="primary"
              fullWidth
              navigateTo="/cart"
              stopPropagation
              icon={BAG_ICON}
              className="!py-2.5 !text-sm shadow-[0_8px_20px_rgba(168,74,102,0.35)]"
            />
          </div>
        ) : null}
      </div>
      <div className="px-3 pb-3.5 pt-3 sm:px-[18px] sm:pb-5 sm:pt-4">
        <div className="truncate text-[10px] font-medium uppercase tracking-[0.07em] text-[#6B4F58] sm:text-xs">
          {product.brand}
        </div>
        <div className="mt-1.5 line-clamp-2 text-[13px] font-bold leading-tight text-[#1A1013] sm:text-base">
          {product.name}
        </div>
        {showRating ? (
          <div className="mt-2 sm:mt-2.5">
            <StarRating rating={product.rating} />
          </div>
        ) : null}
        <div className="mt-2.5 flex items-center justify-between gap-1.5 sm:mt-3">
          <span className="flex flex-col gap-0.5">
            <span className="text-[15px] font-extrabold text-[#1A1013] sm:text-[19px]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-[12.5px] font-medium text-[#A9949A] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </span>
          <ColorDots colors={product.colors} />
        </div>
      </div>
    </div>
  );
}
