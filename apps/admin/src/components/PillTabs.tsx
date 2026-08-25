export default function PillTabs({
  items,
  active,
  onChange,
  bordered = false,
}: {
  items: string[];
  active: string;
  onChange: (v: string) => void;
  bordered?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((label) => {
        const isActive = label === active;
        return (
          <button
            key={label}
            type="button"
            onClick={() => onChange(label)}
            className="rounded-full px-[15px] py-2.5 text-[13px] font-semibold"
            style={{
              background: isActive ? "#E0356F" : "transparent",
              color: isActive ? "#fff" : "#6F5A63",
              border: bordered && !isActive ? "1px solid #F2E4E7" : "none",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
