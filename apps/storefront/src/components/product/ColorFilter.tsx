import { SHADE_FAMILIES } from "@/lib/mock-data";

export default function ColorFilter({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (shades: string[]) => void;
}) {
  const toggle = (name: string) => {
    onChange(selected.includes(name) ? selected.filter((s) => s !== name) : [...selected, name]);
  };

  return (
    <div className="border-t border-[#F4E7EA] py-5">
      <div className="mb-3.5 text-sm font-bold text-[#1A1013]">Shade family</div>
      <div className="flex flex-wrap gap-[9px]">
        {SHADE_FAMILIES.map((s) => {
          const isSelected = selected.includes(s.name);
          return (
            <button
              key={s.name}
              type="button"
              title={s.name}
              aria-label={s.name}
              aria-pressed={isSelected}
              onClick={() => toggle(s.name)}
              className="block h-[26px] w-[26px] cursor-pointer rounded-full border transition-shadow"
              style={{
                background: s.hex,
                borderColor: isSelected ? "#E0356F" : "rgba(46,27,35,0.12)",
                boxShadow: isSelected ? "0 0 0 2px #fff inset, 0 0 0 4px #E0356F" : "none",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
