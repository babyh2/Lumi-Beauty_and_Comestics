"use client";

import { showToast } from "@/components/common/Toast";
import { useWishlistStore } from "@/store/wishlistStore";
import { useHydrated } from "@/hooks/useHydrated";

export default function WishlistButton({
  productId,
  productName,
  size = "sm",
  stopPropagation = false,
  className = "",
}: {
  productId: string;
  productName?: string;
  size?: "sm" | "md" | "lg";
  stopPropagation?: boolean;
  className?: string;
}) {
  const hydrated = useHydrated();
  const saved = useWishlistStore((s) => s.ids.includes(productId));
  const isReady = useWishlistStore((s) => s.isReady);
  const toggle = useWishlistStore((s) => s.toggle);
  const active = hydrated && isReady && saved;

  const box = size === "lg" ? "h-14 w-14" : size === "md" ? "h-12 w-12" : "h-8 w-8";
  const icon = size === "sm" ? 16 : 20;

  return (
    <button
      type="button"
      aria-pressed={active}
      title={active ? "Remove from wishlist" : "Save to wishlist"}
      onClick={(e) => {
        if (stopPropagation) e.stopPropagation();
        if (!isReady) return;
        toggle(productId);
        showToast(
          active
            ? `Removed ${productName ?? "item"} from wishlist`
            : `Saved ${productName ?? "item"} to wishlist`
        );
      }}
      className={`grid flex-none place-items-center rounded-full border-[1.5px] bg-white transition-transform hover:scale-105 ${box} ${
        active ? "border-[#E0356F]" : "border-[#E9BFCA]"
      } ${className}`}
    >
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 24 24"
        fill={active ? "#E0356F" : "none"}
        stroke="#E0356F"
        strokeWidth="1.7"
      >
        <path d="M20.8 8.6c0 4.6-8.8 9.9-8.8 9.9S3.2 13.2 3.2 8.6A4.6 4.6 0 0112 6.9a4.6 4.6 0 018.8 1.7z" />
      </svg>
    </button>
  );
}
