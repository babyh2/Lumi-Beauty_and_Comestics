"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

export default function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[#1A1013]/40" onClick={onClose} />
      <div className="relative w-full max-w-[560px] rounded-[18px] border-[1.5px] border-[#E9BFCA] bg-white p-[26px] shadow-[0_20px_50px_rgba(46,27,35,0.2)]">
        {title ? (
          <div className="mb-[18px] flex items-center justify-between">
            <h2 className="text-[19px] font-extrabold text-[#1A1013]">{title}</h2>
            <button
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-full text-[#6B4F58] hover:bg-[#FBEAEE] hover:text-[#E0356F]"
            >
              ✕
            </button>
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export { Modal };
