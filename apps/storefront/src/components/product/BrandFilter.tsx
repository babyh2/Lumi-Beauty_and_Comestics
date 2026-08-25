"use client";

import { useMemo, useState } from "react";
import type { FacetCount } from "@/lib/catalog";
import Checkbox from "@/components/common/Checkbox";

const VISIBLE_CAP = 8;

export default function BrandFilter({
  facets,
  selected,
  onChange,
}: {
  facets: FacetCount[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const matched = useMemo(
    () => (q ? facets.filter((b) => b.label.toLowerCase().includes(q)) : facets),
    [facets, q]
  );

  const visible = useMemo(() => {
    if (q) return matched.slice(0, VISIBLE_CAP);

    const top = matched.slice(0, VISIBLE_CAP);
    const missingSelected = matched.filter(
      (b) => selected.includes(b.value) && !top.some((t) => t.value === b.value)
    );
    return [...top, ...missingSelected];
  }, [matched, q, selected]);

  const extraCount = matched.length - VISIBLE_CAP;

  const toggle = (value: string) => {
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
  };

  return (
    <div className="border-t border-[#F4E7EA] py-5">
      <div className="mb-3.5 text-sm font-bold text-[#1A1013]">Brand</div>

      <div className="relative mb-3.5">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#B08C96"
          strokeWidth="2"
          className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4.3-4.3" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search brands..."
          className="w-full rounded-lg border border-[#EFDCE1] py-2 pl-8 pr-3 text-[13px] text-[#1A1013] outline-none focus:border-[#E85D93]"
        />
      </div>

      <div className="flex max-h-[260px] flex-col gap-[9px] overflow-y-auto">
        {visible.map((b) => (
          <button
            key={b.value}
            type="button"
            role="checkbox"
            aria-checked={selected.includes(b.value)}
            onClick={() => toggle(b.value)}
            className="flex w-full cursor-pointer items-center gap-2.5 text-left text-sm font-medium text-[#4A343C]"
          >
            <Checkbox checked={selected.includes(b.value)} />
            <span className="truncate">{b.label}</span>
            <span className="ml-auto flex-none text-xs font-medium text-[#8A6B72]">{b.count}</span>
          </button>
        ))}
        {visible.length === 0 ? (
          <p className="text-xs text-[#8A6B72]">No brands match &ldquo;{query}&rdquo;.</p>
        ) : null}
      </div>

      {extraCount > 0 ? (
        <div className="mt-3 text-xs font-medium text-[#8A6B72]">
          {q ? `+${extraCount} more match — refine your search` : `+${extraCount} more — search above to find them`}
        </div>
      ) : null}
    </div>
  );
}
