import type { ProductColor } from "@/types/product";

/**
 * Read-only shade preview for cards. Caps at `max` dots and folds the rest
 * into a "+N" chip — mirrors the overflow pattern used for facet lists
 * elsewhere, so a 12-shade product doesn't blow out the card layout.
 */
export default function ColorDots({
  colors,
  max = 3,
  size = 14,
}: {
  colors: ProductColor[];
  max?: number;
  size?: number;
}) {
  if (colors.length === 0) return null;

  const visible = colors.slice(0, max);
  const extra = colors.length - visible.length;

  return (
    <span className="flex flex-none items-center gap-[5px]">
      {visible.map((c, i) => (
        <span
          key={`${c.hex}-${i}`}
          title={c.name}
          className="block flex-none rounded-full border border-[rgba(46,27,35,0.12)]"
          style={{ background: c.hex, width: size, height: size }}
        />
      ))}
      {extra > 0 ? (
        <span
          title={`${extra} more ${extra === 1 ? "shade" : "shades"}`}
          className="grid flex-none place-items-center rounded-full bg-[#F5F0F1] font-bold text-[#6F5A63]"
          style={{ width: size, height: size, fontSize: Math.max(7, size - 6) }}
        >
          +{extra}
        </span>
      ) : null}
    </span>
  );
}
