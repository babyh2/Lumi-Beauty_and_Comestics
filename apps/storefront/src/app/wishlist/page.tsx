"use client";

import Link from "next/link";
import { useMemo } from "react";
import PageBack from "@/components/layout/PageBack";
import ProductImage from "@/components/product/ProductImage";
import ColorDots from "@/components/product/ColorDots";
import StarRating from "@/components/common/StarRating";
import AddToCartButton from "@/components/product/AddToCartButton";
import Button from "@/components/common/Button";
import { formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/catalog";
import { useWishlistStore } from "@/store/wishlistStore";
import { useHydrated } from "@/hooks/useHydrated";

export default function WishlistPage() {
  const hydrated = useHydrated();
  const ids = useWishlistStore((s) => s.ids);
  const isReady = useWishlistStore((s) => s.isReady);
  const remove = useWishlistStore((s) => s.remove);

  const products = useMemo(
    () => ids.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [ids]
  );

  if (!hydrated || !isReady) return <div className="min-h-[60vh] bg-white" />;

  return (
    <div className="bg-white px-6 pb-16 pt-6 sm:px-10 sm:pt-9">
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-5 flex items-center gap-2 sm:mb-6 md:block">
          <PageBack href="/account" label="Back to account" />
          <h1 className="text-[26px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:text-[34px]">
            Wishlist
          </h1>
          <span className="ml-auto flex-none text-[12.5px] font-medium text-[#7C6670] md:ml-0 md:mt-1.5 md:block">
            {products.length} saved
          </span>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-[#F2E4E7] px-6 py-16 text-center">
            <p className="mb-6 text-[15px] text-[#6F5A63]">
              Nothing saved yet. Tap the heart on any product to keep it here.
            </p>
            <Button href="/products" variant="primary">
              Browse products
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {products.map((p) => {
              const color = p.colors[0];
              return (
                <div
                  key={p.id}
                  className="overflow-hidden rounded-[15px] border border-[#F2E4E7] bg-white sm:rounded-[18px]"
                >
                  <div className="relative aspect-square bg-white">
                    <Link href={`/products/${p.id}`} className="block h-full w-full">
                      <ProductImage src={p.image} alt={p.name} fit="contain" />
                    </Link>
                    {p.compareAtPrice ? (
                      <span className="absolute bottom-2 left-2 rounded-full bg-[#E0356F] px-2 py-1 text-[9.5px] font-extrabold text-white">
                        -{Math.round((1 - p.price / p.compareAtPrice) * 100)}%
                      </span>
                    ) : null}
                    <button
                      onClick={() => remove(p.id)}
                      title="Remove from wishlist"
                      className="absolute right-2 top-2 grid h-[26px] w-[26px] place-items-center rounded-full bg-white shadow-[0_2px_6px_rgba(46,27,35,0.14)]"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#E0356F" stroke="#E0356F" strokeWidth="1.7">
                        <path d="M20.8 8.6c0 4.6-8.8 9.9-8.8 9.9S3.2 13.2 3.2 8.6A4.6 4.6 0 0112 6.9a4.6 4.6 0 018.8 1.7z" />
                      </svg>
                    </button>
                  </div>

                  <div className="px-3 pb-3.5 pt-2.5 sm:px-[18px] sm:pb-5 sm:pt-4">
                    <Link
                      href={`/products/${p.id}`}
                      className="line-clamp-2 text-[12.5px] font-bold leading-tight text-[#1A1013] sm:text-base"
                    >
                      {p.name}
                    </Link>
                    <div className="mt-1.5">
                      <StarRating rating={p.rating} />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-1.5">
                      <span className="flex items-baseline gap-1.5">
                        <span className="text-sm font-extrabold text-[#1A1013] sm:text-[19px]">
                          {formatPrice(p.price)}
                        </span>
                        {p.compareAtPrice ? (
                          <span className="text-[11px] font-medium text-[#A9949A] line-through">
                            {formatPrice(p.compareAtPrice)}
                          </span>
                        ) : null}
                      </span>
                      <ColorDots colors={p.colors} size={12} />
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      <AddToCartButton
                        productId={p.id}
                        brand={p.brand}
                        name={p.name}
                        price={p.price}
                        shade={color?.name ?? "Default"}
                        hex={color?.hex ?? "#E0356F"}
                        image={p.image}
                        label="Add"
                        variant="tint"
                        fullWidth
                        className="!px-0 !py-2 !text-[10.5px] flex-1"
                      />
                      <AddToCartButton
                        productId={p.id}
                        brand={p.brand}
                        name={p.name}
                        price={p.price}
                        shade={color?.name ?? "Default"}
                        hex={color?.hex ?? "#E0356F"}
                        image={p.image}
                        label="Buy now"
                        navigateTo="/checkout/shipping"
                        buyNow
                        fullWidth
                        className="!px-0 !py-2 !text-[10.5px] flex-1"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
