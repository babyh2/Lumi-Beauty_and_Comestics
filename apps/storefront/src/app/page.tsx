"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import Link from "next/link";
import ImagePlaceholder from "@/components/product/ImagePlaceholder";
import ProductImage from "@/components/product/ProductImage";
import ProductGrid from "@/components/product/ProductGrid";
import ColorDots from "@/components/product/ColorDots";
import Tabs from "@/components/common/Tabs";
import Button from "@/components/common/Button";
import { formatPrice } from "@/lib/format";
import { TESTIMONIALS } from "@/lib/mock-data";
import {
  getCatalogStats,
  bestsellers,
  newArrivals,
  onSale,
  crueltyFree,
  recommended,
} from "@/lib/catalog";

const HOME_TABS = ["Bestsellers", "New arrivals", "On sale", "Cruelty free"].map((label) => ({
  key: label,
  label,
}));

export default function HomePage() {
  const [tab, setTab] = useState("Bestsellers");
  const [tabProducts, setTabProducts] = useState<Product[]>([]);
  const [newArrivalsRail, setNewArrivalsRail] = useState<Product[]>([]);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [catalogStats, setCatalogStats] = useState({
    productCount: 0,
    brandCount: 0,
    averageRating: 0,
  });

  useEffect(() => {
    let cancelled = false;

    const loadTabProducts = async () => {
      let products: Product[];

      if (tab === "New arrivals") products = await newArrivals(8);
      else if (tab === "On sale") products = await onSale(8);
      else if (tab === "Cruelty free") products = await crueltyFree(8);
      else products = await bestsellers(8);

      if (!cancelled) setTabProducts(products);
    };

    void loadTabProducts();

    return () => {
      cancelled = true;
    };
  }, [tab]);

  useEffect(() => {
    let cancelled = false;

    const loadHomeSections = async () => {
      const [arrivals, recommendations, stats] = await Promise.all([
        newArrivals(4),
        recommended(4),
        getCatalogStats(),
      ]);

      if (!cancelled) {
        setNewArrivalsRail(arrivals);
        setRecommendedProducts(recommendations);
        setCatalogStats(stats);
      }
    };

    void loadHomeSections();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {/* Hero */}
      <section
        className="px-6 pb-9 pt-8 sm:px-10 sm:pb-[76px] sm:pt-16"
        style={{ background: "linear-gradient(180deg,#FBE3E8 0%,#FCEBEE 70%,#FDF3F4 100%)" }}
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-[14px] py-2 shadow-[0_2px_8px_rgba(46,27,35,0.06)] sm:mb-7 sm:px-[18px] sm:py-[9px]">
              <span className="text-[13px] text-[#E85D93] sm:text-[15px]">✦</span>
              <span className="text-[11.5px] font-semibold text-[#3B2229] sm:text-sm">
                {catalogStats.productCount} products · {catalogStats.brandCount} brands
              </span>
            </div>
            <h1 className="mb-3.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1A1013] sm:mb-[22px] sm:text-[68px] sm:leading-[1.04]">
              Find Your
              <br />
              <span className="text-[#E0356F]">Perfect Shade</span>
            </h1>
            <p className="mb-5 max-w-[480px] text-[13.5px] leading-[1.6] text-[#6F5A63] sm:mb-[34px] sm:text-[17px] sm:leading-[1.65]">
              Foundation, lipstick, eyeliner and more from the brands you trust. Filter by shade, finish and
              price, or just ask our shade assistant.
            </p>
            <div className="mb-7 flex flex-wrap gap-2.5 sm:mb-11 sm:gap-3.5">
              <Button
                href="/products"
                variant="primary"
                className="shadow-[0_6px_18px_rgba(168,74,102,0.28)] sm:px-8 sm:py-4 sm:text-base"
              >
                Shop all products
              </Button>
              <Button
                variant="outline"
                className="sm:px-8 sm:py-4 sm:text-base"
                onClick={() => window.dispatchEvent(new CustomEvent("lumi:open-chat"))}
              >
                Ask the assistant
              </Button>
            </div>
            <div className="flex gap-8 sm:gap-[52px]">
              <div>
                <div className="text-2xl font-extrabold text-[#E0356F] sm:text-3xl">{catalogStats.productCount}</div>
                <div className="mt-1 text-xs font-medium text-[#7C6670] sm:mt-[7px] sm:text-sm">Products</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#E0356F] sm:text-3xl">{catalogStats.brandCount}</div>
                <div className="mt-1 text-xs font-medium text-[#7C6670] sm:mt-[7px] sm:text-sm">Brands</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#E0A400] sm:text-3xl">{catalogStats.averageRating.toFixed(1)} ★</div>
                <div className="mt-1 text-xs font-medium text-[#7C6670] sm:mt-[7px] sm:text-sm">Avg. rating</div>
              </div>
            </div>
          </div>
          <div className="relative h-full w-full mt-8 lg:mt-0">
            <img
              src="/hero-campaign.jpg"
              alt="hero campaign shot"
              className="aspect-[4/4.6] w-full object-cover rounded-[22px] shadow-[0_18px_44px_rgba(46,27,35,0.12)]"
            />
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-white px-6 pb-5 pt-10 sm:px-10 sm:pt-[76px]">
        <div className="mx-auto max-w-[1360px] text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-[#FBEAEE] px-[14px] py-1.5 sm:mb-5 sm:px-[18px] sm:py-2">
            <span className="text-[#E85D93]">✦</span>
            <span className="text-[11.5px] font-semibold text-[#E0356F] sm:text-[13px]">Curated collection</span>
          </div>
          <h2 className="mb-2.5 text-[24px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#1A1013] sm:mb-3.5 sm:text-[42px]">
            Shop the <span className="text-[#E0356F]">bestsellers</span>
          </h2>
          <p className="mx-auto mb-5 max-w-[560px] text-[13.5px] leading-[1.6] text-[#6F5A63] sm:mb-[34px] sm:text-base">
            The shades our customers reorder most, across every category.
          </p>
          {/* On phones a single row can't fit all 4 pills and wraps unevenly
              (one alone on top, three below) inside what's meant to look like
              one pill — a 2-column grid keeps it even until there's room for
              a real row at sm. */}
          <div className="mx-auto mb-6 w-full max-w-[360px] rounded-[20px] bg-[#FBEAEE] p-[5px] sm:mb-10 sm:inline-flex sm:w-auto sm:max-w-none sm:rounded-full">
            <Tabs items={HOME_TABS} active={tab} onChange={setTab} size="xs" gridOnMobile />
          </div>
        </div>
        <div className="mx-auto max-w-[1360px]">
          <ProductGrid products={tabProducts} showWishlist />
        </div>
        <div className="mt-7 text-center sm:mt-11">
          <Button href="/products" variant="tint" className="sm:px-8 sm:py-4 sm:text-base">
            View all {catalogStats.productCount} products
          </Button>
        </div>
      </section>

      {/* New arrivals */}
      <section className="bg-gradient-to-b from-[#FDF3F4] to-white px-6 py-10 sm:px-10 sm:py-[70px]">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-4 flex items-baseline justify-between sm:mb-[26px]">
            <h2 className="text-[21px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1A1013] sm:text-[34px]">
              New <span className="text-[#E0356F]">arrivals</span>
            </h2>
            <Link href="/products?sort=Newest" className="text-[12.5px] font-bold text-[#E0356F] sm:text-sm">
              View all
            </Link>
          </div>
          <div className="-mx-6 flex gap-3.5 overflow-x-auto px-6 pb-2 sm:mx-0 sm:gap-[22px] sm:px-0">
            {newArrivalsRail.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="w-[190px] flex-none overflow-hidden rounded-[15px] border border-[#F2E4E7] bg-white transition-shadow hover:shadow-[0_14px_32px_rgba(46,27,35,0.12)] sm:w-[270px] sm:rounded-[18px]"
              >
                <div className="relative aspect-square bg-white">
                  <ProductImage src={p.image} alt={p.name} fit="contain" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#F6C9D4] px-[11px] py-1.5 text-[10px] font-bold uppercase tracking-[0.09em] text-[#B81C54]">
                    New
                  </span>
                </div>
                <div className="px-3 pb-3.5 pt-3 sm:px-4 sm:pb-[18px] sm:pt-3.5">
                  <div className="truncate text-[10px] font-medium uppercase tracking-[0.07em] text-[#6B4F58] sm:text-xs">
                    {p.brand}
                  </div>
                  <div className="mt-1.5 line-clamp-2 text-[13px] font-bold leading-tight text-[#1A1013] sm:text-[15px]">
                    {p.name}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 sm:mt-[11px]">
                    <span className="text-[15px] font-extrabold text-[#1A1013] sm:text-[17px]">
                      {formatPrice(p.price)}
                    </span>
                    <ColorDots colors={p.colors} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended for you */}
      <section className="bg-white px-6 py-10 sm:px-10 sm:py-[70px]">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-[#FBEAEE] px-[14px] py-1.5 sm:mb-5 sm:px-[18px] sm:py-2">
            <span className="text-[#E85D93]">✦</span>
            <span className="text-[11.5px] font-semibold text-[#E0356F] sm:text-[13px]">Picked for you</span>
          </div>
          <h2 className="mb-4 text-[21px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#1A1013] sm:mb-[30px] sm:text-[34px]">
            Recommended based on your <span className="text-[#E0356F]">browsing</span>
          </h2>
          <ProductGrid products={recommendedProducts} />
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="px-6 py-10 sm:px-10 sm:py-[76px]"
        style={{ background: "linear-gradient(180deg,#FDF3F4,#FBE3E8)" }}
      >
        <div className="mx-auto max-w-[1360px] text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-white px-[14px] py-1.5 sm:mb-5 sm:px-[18px] sm:py-2">
            <span className="text-[#E85D93]">❞</span>
            <span className="text-[11.5px] font-semibold text-[#E0356F] sm:text-[13px]">Customer reviews</span>
          </div>
          <h2 className="mb-6 text-[24px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#1A1013] sm:mb-10 sm:text-[40px]">
            What our <span className="text-[#E0356F]">customers</span> say
          </h2>
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3 sm:gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl bg-white p-[26px_26px_22px] shadow-[0_3px_14px_rgba(46,27,35,0.06)]">
                <div className="text-[15px] tracking-[2px] text-[#E0A400]">★★★★★</div>
                <p className="my-3.5 text-[15px] leading-[1.6] text-[#4A343C]">{t.quote}</p>
                <div className="text-[13px] font-semibold text-[#E0356F]">{t.product}</div>
                <div className="mt-4 flex items-center gap-[11px]">
                  <span className="block h-[34px] w-[34px] rounded-full bg-[#F1DDE1]" />
                  <span>
                    <span className="block text-[13px] font-bold text-[#1A1013]">{t.name}</span>
                    <span className="block text-xs font-medium text-[#7C6670]">✓ Verified purchase</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#E0356F] px-6 py-11 text-center sm:px-10 sm:py-[66px]">
        <div className="mx-auto max-w-[720px]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/16 px-[14px] py-1.5 sm:mb-[22px] sm:px-[18px] sm:py-2">
            <span className="text-[11.5px] font-semibold text-white sm:text-[13px]">Exclusive offer</span>
          </div>
          <h2 className="mb-3 text-[24px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:mb-4 sm:text-[42px]">
            Get 15% off your first order
          </h2>
          <p className="mb-5 text-[13.5px] leading-[1.6] text-white/82 sm:mb-[30px] sm:text-base">
            Join the Lumi list for new arrivals, restock alerts and shade-matching tips.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto flex max-w-[480px] flex-col gap-3 sm:flex-row"
          >
            <input
              placeholder="you@email.com"
              className="flex-1 rounded-full border-0 px-[22px] py-[15px] text-[15px] outline-none"
            />
            <Button type="submit" variant="dark">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
