import type { FacetCount } from "@/lib/catalog";

export default function TagFilter({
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
    <div className="border-t border-[#F4E7EA] py-5 pb-1">
      <div className="mb-3.5 text-sm font-bold text-[#1A1013]">Tags</div>
      <div className="flex flex-wrap gap-2">
        {facets.map((t) => {
          const active = selected.includes(t.value);
          return (
            <button
              key={t.value}
              onClick={() => toggle(t.value)}
              className="rounded-full border px-3.5 py-[7px] text-xs font-semibold"
              style={
                active
                  ? { borderColor: "#E85D93", color: "#E0356F", background: "#FBEAEE" }
                  : { borderColor: "#EFDCE1", color: "#6F5A63", background: "transparent" }
              }
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
