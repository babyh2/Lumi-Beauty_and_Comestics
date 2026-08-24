"use client";

import { useMemo, useState } from "react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PageBack from "@/components/layout/PageBack";
import ProductImageGallery from "@/components/product/ProductImageGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductOptionsModal, { type CartActionKind } from "@/components/product/ProductOptionsModal";
import ReviewList from "@/components/product/ReviewList";
import RelatedProducts from "@/components/product/RelatedProducts";
import WishlistButton from "@/components/product/WishlistButton";
import Tabs from "@/components/common/Tabs";
import Button from "@/components/common/Button";
import { useCartAction } from "@/hooks/useCartAction";
import { getProduct, relatedProducts } from "@/lib/catalog";
import { PDP_REVIEWS } from "@/lib/mock-data";

type Tab = "desc" | "reviews" | "ship";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = useMemo(() => getProduct(params.id), [params.id]);
  const related = useMemo(() => (product ? relatedProducts(product.id) : []), [product]);
  const cartAction = useCartAction();

  const [tab, setTab] = useState<Tab>("desc");
  const [pendingAction, setPendingAction] = useState<CartActionKind | null>(null);
  const [initialShadeIndex, setInitialShadeIndex] = useState(0);

  if (!product) {
    return (
      <div className="bg-white px-6 py-24 text-center sm:px-10">
        <h1 className="mb-3 text-3xl font-extrabold text-[#1A1013]">Product not found</h1>
        <p className="mb-8 text-[#7C6670]">This product may have been removed or the link is incorrect.</p>
        <Button href="/products" variant="primary">
          Back to all products
        </Button>
      </div>
    );
  }

  const openOptions = (action: CartActionKind, shadeIndex = 0) => {
    setInitialShadeIndex(shadeIndex);
    setPendingAction(action);
  };

  const confirmOptions = (shadeIndex: number, qty: number) => {
    const shade = product.colors[shadeIndex];
    const buyNow = pendingAction === "buy";
    cartAction(
      {
        productId: product.id,
        brand: product.brand,
        name: product.name,
        price: product.price,
        shade: shade?.name ?? "Default",
        hex: shade?.hex ?? "#E0356F",
        image: product.image,
      },
      qty,
      { buyNow, navigateTo: buyNow ? "/checkout/shipping" : undefined }
    );
    setPendingAction(null);
  };

  return (
    <div className="bg-white px-6 pb-[96px] pt-4 sm:px-10 sm:pb-20 sm:pt-7">
      <div className="mx-auto max-w-[1360px]">
        {/* A four-level breadcrumb wraps into three lines at 390px, so mobile
            gets the arrow instead and desktop keeps the full trail. */}
        <div className="mb-3 md:hidden">
          <PageBack href="/products" label="All products" variant="mobile-only" />
        </div>
        <Breadcrumb
          className="mb-4 hidden sm:mb-6 md:block"
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.productType, href: `/products?type=${product.productTypeSlug}` },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 items-start gap-6 sm:gap-10 lg:grid-cols-[460px_1fr] lg:gap-12">
          <ProductImageGallery images={[product.image, product.thumbnail]} alt={product.name} />

          <div>
            <ProductInfo product={product} />

            {/* Every shade shown, on every breakpoint — not just a capped
                preview. Tapping one opens the same options modal used by Add
                to cart / Buy now, pre-selected to that shade. */}
            {product.colors.length ? (
              <div className="mb-6">
                <div className="mb-3 flex items-baseline gap-2">
                  <span className="text-sm font-bold text-[#1A1013]">Shade</span>
                  <span className="text-xs font-medium text-[#8A6B72]">
                    ({product.colors.length} {product.colors.length === 1 ? "shade" : "shades"})
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((c, i) => (
                    <button
                      key={`${c.hex}-${i}`}
                      type="button"
                      title={c.name}
                      aria-label={`Select ${c.name}`}
                      onClick={() => openOptions("cart", i)}
                      className="h-11 w-11 flex-none rounded-full transition-transform hover:scale-110"
                      style={{
                        background: c.hex,
                        boxShadow: "0 0 0 2px #fff inset, 0 0 0 1px rgba(46,27,35,0.12)",
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mb-[22px] hidden flex-wrap gap-3.5 md:flex">
              <Button
                variant="primary"
                fullWidth
                onClick={() => openOptions("cart")}
                className="flex-1 !py-[17px] !text-base shadow-[0_6px_18px_rgba(168,74,102,0.26)]"
              >
                Add to cart
              </Button>
              <Button
                variant="tint"
                fullWidth
                onClick={() => openOptions("buy")}
                className="flex-1 !bg-white !py-[17px] !text-base !text-[#E0356F] !border-[1.5px] !border-[#E9BFCA] hover:!bg-[#FDF1F3]"
              >
                Buy now
              </Button>
              <WishlistButton productId={product.id} productName={product.name} size="lg" />
            </div>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <span key={t} className="rounded-full bg-[#F5F0F1] px-3.5 py-2 text-xs font-semibold text-[#6F5A63]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div id="reviews" className="mt-9 border-t border-[#F2E4E7] sm:mt-16">
          <div className="mt-6">
            <Tabs
              items={[
                { key: "desc", label: "Description" },
                { key: "reviews", label: "Reviews" },
                { key: "ship", label: "Shipping & returns" },
              ]}
              active={tab}
              onChange={(k) => setTab(k as Tab)}
              wrap
            />
          </div>

          <div className="mt-7 max-w-[720px]">
            {tab === "desc" ? (
              <div className="text-[15px] leading-[1.8] text-[#5B444C]">
                {product.description ? (
                  <p>{product.description}</p>
                ) : (
                  <p className="text-[#8A6B72]">No description available for this product yet.</p>
                )}
              </div>
            ) : null}

            {tab === "reviews" ? (
              <ReviewList reviews={product.rating != null ? PDP_REVIEWS : []} productName={product.name} />
            ) : null}

            {tab === "ship" ? (
              <div className="text-[15px] leading-[1.8] text-[#5B444C]">
                Free standard shipping on orders over $50, otherwise a flat $5. Orders ship within 1–2
                business days. Unopened products can be returned within 30 days for a full refund.
              </div>
            ) : null}
          </div>
        </div>

        <RelatedProducts products={related} />
      </div>

      {/* Mobile action bar — replaces the inline buttons below md, so the
          primary action stays reachable without scrolling back up. Both
          buttons open the same options modal as their desktop counterparts. */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2.5 border-t border-[#F2E4E7] bg-white px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 md:hidden">
        <WishlistButton productId={product.id} productName={product.name} size="md" />
        <Button
          variant="tint"
          fullWidth
          onClick={() => openOptions("cart")}
          className="flex-1 !px-3 !py-3.5 !text-[14px]"
        >
          Add to cart
        </Button>
        <Button
          variant="primary"
          fullWidth
          onClick={() => openOptions("buy")}
          className="flex-1 !px-3 !py-3.5 !text-[14px]"
        >
          Buy now
        </Button>
      </div>

      <ProductOptionsModal
        open={pendingAction != null}
        product={product}
        action={pendingAction ?? "cart"}
        initialShadeIndex={initialShadeIndex}
        onClose={() => setPendingAction(null)}
        onConfirm={confirmOptions}
      />
    </div>
  );
}
