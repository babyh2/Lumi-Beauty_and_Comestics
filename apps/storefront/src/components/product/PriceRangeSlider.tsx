"use client";

import { useEffect, useState } from "react";

export default function PriceRangeSlider({
  bounds,
  valueMin,
  valueMax,
  onChange,
}: {
  bounds: { min: number; max: number };
  valueMin: number;
  valueMax: number;
  onChange: (min: number, max: number) => void;
}) {
  const sliderMin = Math.floor(bounds.min);
  const sliderMax = Math.max(sliderMin + 1, Math.ceil(bounds.max));

  // Local state drives the visual drag so it stays smooth; the parent's
  // onChange (which pushes a URL update) only fires once on release instead
  // of on every pixel of drag movement.
  const [localMin, setLocalMin] = useState(Math.round(valueMin));
  const [localMax, setLocalMax] = useState(Math.round(valueMax));

  useEffect(() => {
    setLocalMin(Math.round(valueMin));
    setLocalMax(Math.round(valueMax));
  }, [valueMin, valueMax]);

  const span = Math.max(1, sliderMax - sliderMin);
  const leftPct = ((localMin - sliderMin) / span) * 100;
  const rightPct = 100 - ((localMax - sliderMin) / span) * 100;

  const commit = () => onChange(localMin, localMax);

  return (
    <div className="border-t border-[#F4E7EA] py-5">
      <div className="mb-4 text-sm font-bold text-[#1A1013]">Price range</div>
      <div className="relative mx-1.5 mb-4 h-5">
        <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-[#F4E1E6]" />
        <div
          className="absolute top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-[#F6C9D4]"
          style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
        />
        <input
          type="range"
          min={sliderMin}
          max={sliderMax}
          value={localMin}
          onChange={(e) => setLocalMin(Math.min(Number(e.target.value), localMax))}
          onMouseUp={commit}
          onTouchEnd={commit}
          onKeyUp={commit}
          className="price-range-thumb absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent"
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={sliderMin}
          max={sliderMax}
          value={localMax}
          onChange={(e) => setLocalMax(Math.max(Number(e.target.value), localMin))}
          onMouseUp={commit}
          onTouchEnd={commit}
          onKeyUp={commit}
          className="price-range-thumb absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent"
          aria-label="Maximum price"
        />
      </div>
      <div className="flex justify-between text-[13px] font-semibold text-[#6F5A63]">
        <span>${localMin}</span>
        <span>${localMax}</span>
      </div>
    </div>
  );
}
