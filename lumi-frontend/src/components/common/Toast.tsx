"use client";

import { useEffect, useState } from "react";

const EVENT = "lumi:toast";
let toastId = 0;

export function showToast(message: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { id: ++toastId, message } }));
}

export default function Toaster() {
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const { id, message } = (e as CustomEvent<{ id: number; message: string }>).detail;
      setToasts((t) => [...t, { id, message }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
    };
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed left-1/2 top-6 z-[80] flex -translate-x-1/2 flex-col items-center gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="rounded-full bg-[#1A1013] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(46,27,35,0.28)]"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

export { Toaster as Toast };
