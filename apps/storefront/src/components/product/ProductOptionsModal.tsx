"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ProductImage from "./ProductImage";
import QuantitySelector from "./QuantitySelector";
import { formatPrice } from "@/lib/format";

export type CartActionKind = "cart" | "buy";

/**
 * Shared "pick a shade + quantity, then confirm" step for Add to cart / Buy
 * now. Below md it behaves like the app's other bottom sheets (Filters, More
 * filters); from md up it centers as a regular dialog — same component, same
 * confirm logic, both breakpoints.
 */
export default function ProductOptionsModal({
  open,
  product,
  action,
  initialShadeIndex = 0,
  onClose,
  onConfirm,
}: {
  open: boolean;
  product: Product;
  action: CartActionKind;
  /** Pre-selects a shade — e.g. when the shopper tapped a specific swatch on the page. */
  initialShadeIndex?: number;
  onClose: () => void;
  onConfirm: (shadeIndex: number, qty: number) => void;
}) {
  const [shadeIdx, setShadeIdx] = useState(initialShadeIndex);
  const [qty, setQty] = useState(1);

  // Fresh picks every time the sheet opens, including when re-opened for a
  // different product (or a different swatch) without the page remounting.
  useEffect(() => {
    if (open) {
      setShadeIdx(initialShadeIndex);
      setQty(1);
    }
  }, [open, product.id, initialShadeIndex]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const shade = product.colors[shadeIdx];
  const lineTotal = product.price * qty;
  const confirmLabel =
    action === "buy" ? `Buy now · ${formatPrice(lineTotal)}` : `Add to cart · ${formatPrice(lineTotal)}`;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={action === "buy" ? "Buy now" : "Add to cart"}
    >
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 h-full w-full bg-[rgba(26,16,19,0.42)]" />

      <div className="relative flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-[22px] bg-white shadow-[0_-12px_34px_rgba(46,27,35,0.18)] sm:max-h-[85vh] sm:max-w-[440px] sm:rounded-[20px] sm:shadow-[0_20px_50px_rgba(46,27,35,0.2)]">
        <span className="mx-auto mt-3.5 block h-1 w-[42px] flex-none rounded-full bg-[#EADADE] sm:hidden" />

        <div className="flex flex-none items-center gap-3.5 border-b border-[#F4E7EA] px-5 py-4">
          <div className="h-14 w-14 flex-none overflow-hidden rounded-xl bg-white">
            <ProductImage src={product.image} alt={product.name} className="h-full w-full" />
          </div>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13.5px] font-bold text-[#1A1013]">{product.name}</span>
            <span className="mt-0.5 flex items-baseline gap-2">
              <span className="text-base font-extrabold text-[#E0356F]">{formatPrice(product.price)}</span>
              {product.compareAtPrice ? (
                <span className="text-xs font-medium text-[#A9949A] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              ) : null}
            </span>
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 flex-none place-items-center rounded-full text-[#8A6B72] hover:bg-[#FBEAEE] hover:text-[#E0356F]"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {product.colors.length ? (
            <div className="mb-6">
              <div className="mb-3 flex items-baseline gap-2">
                <span className="text-sm font-bold text-[#1A1013]">Shade:</span>
                <span className="text-sm font-medium text-[#6F5A63]">{shade?.name}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={`${c.hex}-${i}`}
                    type="button"
                    onClick={() => setShadeIdx(i)}
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={shadeIdx === i}
                    className="h-11 w-11 rounded-full"
                    style={{
                      background: c.hex,
                      border: `2.5px solid ${shadeIdx === i ? "#E0356F" : "transparent"}`,
                      boxShadow: "0 0 0 2px #fff inset",
                    }}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#1A1013]">Quantity</span>
            <QuantitySelector value={qty} onChange={setQty} />
          </div>
        </div>

        <div className="flex-none border-t border-[#F2E4E7] px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-4 sm:pb-5">
          <button
            type="button"
            onClick={() => onConfirm(shadeIdx, qty)}
            className="w-full rounded-full bg-[#E0356F] py-[15px] text-center text-[15px] font-bold text-white hover:bg-[#B81C54]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
