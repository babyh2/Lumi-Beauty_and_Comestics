"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProductImage from "./ProductImage";

const AUTOPLAY_MS = 5000;
/** Minimum horizontal travel before a touch counts as a swipe rather than a tap. */
const SWIPE_THRESHOLD = 40;

const CHEVRON = (d: string) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B2229" strokeWidth="2.2">
    <path d={d} />
  </svg>
);

export default function ProductImageGallery({ images, alt }: { images: string[]; alt: string }) {
  const gallery = images.filter(Boolean);
  const count = gallery.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number) => setActive(count > 0 ? ((index % count) + count) % count : 0),
    [count]
  );

  // Depending on `active` restarts the countdown on every change, so clicking an
  // arrow or a dot gives you a fresh 5s instead of an immediate jump.
  useEffect(() => {
    if (count < 2 || paused) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, count, paused]);

  if (count === 0) {
    return <div className="aspect-square rounded-[20px] border border-[#F2E4E7] bg-white" />;
  }

  const multiple = count > 1;

  return (
    <div>
      <div
        className="relative aspect-square overflow-hidden rounded-[20px] border border-[#F2E4E7] bg-white"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${alt} images`}
        // Only a real mouse pauses playback — on touch, pointerenter fires on tap
        // and never leaves, which would freeze the carousel for good.
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          setPaused(false);
          if (start == null || !multiple) return;
          const delta = e.changedTouches[0].clientX - start;
          if (Math.abs(delta) >= SWIPE_THRESHOLD) goTo(active + (delta < 0 ? 1 : -1));
        }}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {gallery.map((src, i) => (
            <div key={`${src}-${i}`} className="h-full w-full flex-none" aria-hidden={i !== active}>
              <ProductImage src={src} alt={`${alt} — image ${i + 1} of ${count}`} className="h-full w-full" />
            </div>
          ))}
        </div>

        {multiple ? (
          <>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-[0_2px_10px_rgba(46,27,35,0.18)] backdrop-blur-sm transition hover:bg-white active:scale-95 sm:left-3.5 sm:h-10 sm:w-10"
            >
              {CHEVRON("M15 6l-6 6 6 6")}
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-[0_2px_10px_rgba(46,27,35,0.18)] backdrop-blur-sm transition hover:bg-white active:scale-95 sm:right-3.5 sm:h-10 sm:w-10"
            >
              {CHEVRON("M9 6l6 6-6 6")}
            </button>
          </>
        ) : null}
      </div>

      {multiple ? (
        <>
          {/* Dots on mobile, thumbnail strip from sm up. */}
          <div className="mt-3 flex justify-center gap-1.5 sm:hidden">
            {gallery.map((src, i) => (
              <button
                key={`dot-${src}-${i}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === active}
                className="h-[7px] rounded-full transition-all duration-300"
                style={{ width: i === active ? 18 : 7, background: i === active ? "#E0356F" : "#EFDCE1" }}
              />
            ))}
          </div>

          <div className="mt-3.5 hidden grid-cols-4 gap-3 sm:grid">
            {gallery.map((src, i) => (
              <button
                key={`thumb-${src}-${i}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className="aspect-square cursor-pointer overflow-hidden rounded-xl bg-white transition-colors"
                style={{ border: `1.5px solid ${i === active ? "#E0356F" : "#F2E4E7"}` }}
              >
                <ProductImage src={src} alt={`${alt} thumbnail ${i + 1}`} className="h-full w-full" />
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
