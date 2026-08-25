"use client";

import { useEffect, useRef, useState } from "react";

export interface FilterOption {
  key: string;
  label: string;
}

/**
 * Pill-style dropdown for picking one of a few filters — a custom-built
 * button + panel rather than a native `<select>`, since the option list of a
 * native select can't be restyled (it falls back to plain OS/browser chrome
 * that clashes with the rest of the page). The button has a small minimum
 * width (roughly what the longest option needs) rather than a fixed one, so
 * it doesn't look oversized for a short label like "On sale" — and the open
 * panel is exactly as wide as the button (`w-full` on a `relative` box whose
 * only in-flow child is the button), so it never overhangs it.
 */
export default function FilterDropdown({
  items,
  active,
  onChange,
}: {
  items: FilterOption[];
  active: string;
  onChange: (key: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeLabel = items.find((i) => i.key === active)?.label ?? items[0]?.label;

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex min-w-[150px] items-center justify-center gap-2 rounded-full border border-[#E9BFCA] bg-[#FBEAEE] px-5 py-2.5 text-sm font-bold text-[#E0356F]"
      >
        {activeLabel}
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#E0356F"
          strokeWidth="2.4"
          className="flex-none transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open ? (
        // `w-full` here means "as wide as the trigger" — the trigger button is
        // the only thing that gives this `relative` box its width, since an
        // absolutely-positioned child doesn't contribute to it. Matches the
        // panel to the button instead of overhanging it on both sides.
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+8px)] z-20 w-full overflow-hidden rounded-2xl border border-[#F2E4E7] bg-white py-1.5 text-left shadow-[0_14px_32px_rgba(46,27,35,0.14)]"
        >
          {items.map((t) => {
            const isActive = t.key === active;
            return (
              <button
                key={t.key}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onChange(t.key);
                  setOpen(false);
                }}
                className={`block w-full px-4 py-2.5 text-[13.5px] font-semibold ${
                  isActive ? "bg-[#FBEAEE]" : "hover:bg-[#FDF1F3]"
                }`}
                style={{ color: isActive ? "#B81C54" : "#3B2229" }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
