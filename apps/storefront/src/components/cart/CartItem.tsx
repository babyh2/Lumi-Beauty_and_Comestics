import ProductImage from "@/components/product/ProductImage";
import QuantitySelector from "@/components/product/QuantitySelector";
import { formatPrice } from "@/lib/format";
import type { CartItem as CartItemType } from "@/store/cartStore";

export default function CartItem({
  item,
  selected,
  onToggleSelected,
  onQtyChange,
  onRemove,
}: {
  item: CartItemType;
  selected: boolean;
  onToggleSelected: () => void;
  onQtyChange: (qty: number) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-[#F6EDEF] px-4 py-[15px] sm:items-center sm:gap-5 sm:px-6 sm:py-[22px]">
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggleSelected}
        aria-label={`Select ${item.name}`}
        className="mt-6 h-[17px] w-[17px] flex-none accent-[#E0356F] sm:mt-0 sm:h-[19px] sm:w-[19px]"
      />
      <div className="h-[68px] w-[68px] flex-none overflow-hidden rounded-xl bg-white sm:h-24 sm:w-24 sm:rounded-[14px]">
        <ProductImage src={item.image ?? ""} alt={item.name} className="h-full w-full" />
      </div>

      <div className="min-w-0 flex-1 sm:min-w-[160px]">
        <div className="hidden text-xs font-medium uppercase tracking-[0.07em] text-[#6B4F58] sm:block">
          {item.brand}
        </div>
        <div className="line-clamp-2 text-[13.5px] font-bold leading-tight text-[#1A1013] sm:mt-1 sm:text-lg sm:leading-normal">
          {item.name}
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-[11.5px] font-medium text-[#7C6670] sm:mt-[7px] sm:text-[13px]">
          <span
            className="block h-3 w-3 flex-none rounded-full border border-[rgba(46,27,35,0.14)] sm:h-3.5 sm:w-3.5"
            style={{ background: item.hex }}
          />
          <span className="truncate">{item.shade}</span>
        </div>

        {/* Below sm the quantity stepper and line total move under the title,
            stacked in a column — side by side there is not enough room at
            390px and the stepper ends up cramped. */}
        <div className="mt-2.5 flex flex-col items-start gap-2 sm:hidden">
          <QuantitySelector value={item.qty} onChange={onQtyChange} compact />
          <span className="text-sm font-extrabold text-[#1A1013]">{formatPrice(item.price * item.qty)}</span>
        </div>
      </div>

      <div className="hidden sm:block">
        <QuantitySelector value={item.qty} onChange={onQtyChange} compact />
      </div>
      <div className="hidden w-[88px] text-right text-lg font-extrabold text-[#1A1013] sm:block">
        {formatPrice(item.price * item.qty)}
      </div>
      <button
        onClick={onRemove}
        aria-label={`Remove ${item.name}`}
        className="grid h-8 w-8 flex-none place-items-center rounded-full text-sm text-[#8A6B72] hover:bg-[#FBEAEE] hover:text-[#E0356F] sm:h-[34px] sm:w-[34px] sm:text-base"
      >
        ✕
      </button>
    </div>
  );
}
