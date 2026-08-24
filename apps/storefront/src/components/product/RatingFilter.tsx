const OPTIONS = [
    { min: 5, stars: "★★★★★", label: "5.0" },
    { min: 4, stars: "★★★★", label: "4.0 & up" },
    { min: 3, stars: "★★★", label: "3.0 & up" },
    { min: 2, stars: "★★", label: "2.0 & up" },
  ];
  
  export default function RatingFilter({ value, onChange }: { value: number; onChange: (min: number) => void }) {
    return (
      <div className="border-t border-[#F4E7EA] py-5">
        <div className="mb-3.5 text-sm font-bold text-[#1A1013]">Rating</div>
        <div className="flex flex-col gap-[11px]">
          {OPTIONS.map((r) => {
            const isSelected = value === r.min;
            return (
              <button
                key={r.min}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onChange(isSelected ? 0 : r.min)}
                className="flex w-full cursor-pointer items-center gap-2.5 text-left text-sm font-medium text-[#4A343C]"
              >
                <span
                  className="grid h-[17px] w-[17px] flex-none place-items-center rounded-full border-[1.5px] transition-colors"
                  style={{ borderColor: isSelected ? "#E0356F" : "#E5B9C4" }}
                >
                  {isSelected ? <span className="h-[9px] w-[9px] rounded-full bg-[#E0356F]" /> : null}
                </span>
                <span className="text-lg leading-none tracking-[1px] text-[#E0A400]">{r.stars}</span>
                {r.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  