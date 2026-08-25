import type { FacetCount } from "@/lib/catalog";
import Checkbox from "@/components/common/Checkbox";

export default function CategoryFilter({
  facets,
  selected,
  onChange,
}: {
  facets: FacetCount[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const toggle = (value: string) => {
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
  };

  return (
    <div className="border-t border-[#F4E7EA] py-5">
      <div className="mb-3.5 text-sm font-bold text-[#1A1013]">Product type</div>
      <div className="flex flex-col gap-[9px]">
        {facets.map((c) => (
          <button
            key={c.value}
            type="button"
            role="checkbox"
            aria-checked={selected.includes(c.value)}
            onClick={() => toggle(c.value)}
            className="flex w-full cursor-pointer items-center gap-2.5 text-left text-sm font-medium text-[#4A343C]"
          >
            <Checkbox checked={selected.includes(c.value)} />
            {c.label}
            <span className="ml-auto text-xs font-medium text-[#8A6B72]">{c.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
