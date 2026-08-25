"use client";

import { useEffect, useRef, useState } from "react";

export const SORT_OPTIONS = ["Most popular", "Price: low to high", "Price: high to low", "Highest rated", "Newest"];

export default function SortDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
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

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-[#EFDCE1] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1A1013] hover:border-[#E85D93]"
      >
        Sort: {value}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8A6B72"
          strokeWidth="2.2"
          className="transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+8px)] z-20 w-[200px] overflow-hidden rounded-2xl border border-[#F2E4E7] bg-white py-1.5 shadow-[0_14px_32px_rgba(46,27,35,0.14)]">
          {SORT_OPTIONS.map((s) => {
            const active = s === value;
            return (
              <button
                key={s}
                type="button"
                onClick={() => {
                  onChange(s);
                  setOpen(false);
                }}
                className={`block w-full px-4 py-2.5 text-left text-[13.5px] font-semibold ${active ? "bg-[#FBEAEE]" : "hover:bg-[#FDF1F3]"}`}
                style={{ color: active ? "#B81C54" : "#3B2229" }}
              >
                {s}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
