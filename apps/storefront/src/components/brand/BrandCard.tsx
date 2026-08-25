"use client";

import { useRouter } from "next/navigation";

export default function BrandCard({
  name,
  count,
  slug,
  variant = "tile",
}: {
  name: string;
  count?: number;
  slug?: string;
  variant?: "tile" | "detailed";
}) {
  const router = useRouter();
  const go = () => router.push(slug ? `/products?brand=${slug}` : "/products");

  if (variant === "detailed") {
    return (
      <div
        onClick={go}
        className="flex cursor-pointer items-center gap-3.5 rounded-[14px] border border-[#F2E4E7] px-4 py-3 hover:border-[#E85D93] hover:bg-[#FDF7F8] sm:gap-4 sm:rounded-2xl sm:px-6 sm:py-[22px]"
      >
        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[10px] bg-[#FBEAEE] text-sm font-extrabold text-[#B81C54] sm:h-[52px] sm:w-[52px] sm:rounded-xl sm:text-base">
          {name.slice(0, 2)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-[#1A1013] sm:text-base">{name}</span>
          <span className="mt-0.5 block text-[11.5px] font-medium text-[#6B4F58] sm:mt-1 sm:text-[13px]">
            {count} products
          </span>
        </span>
      </div>
    );
  }

  return (
    <div
      onClick={go}
      className="grid h-[76px] cursor-pointer place-items-center rounded-xl border border-[#F2E4E7] text-center text-sm font-bold text-[#7C6670] hover:border-[#E85D93] hover:text-[#E0356F]"
    >
      {name}
    </div>
  );
}
