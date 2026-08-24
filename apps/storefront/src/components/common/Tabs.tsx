export interface TabItem {
  key: string;
  label: string;
}

const SIZES = {
  md: "px-[22px] py-3 text-[15px] font-bold",
  sm: "px-5 py-2.5 text-[13.5px] font-semibold",
  xs: "px-[26px] py-[11px] text-sm font-semibold",
};

export default function Tabs({
  items,
  active,
  onChange,
  wrap = false,
  size = "md",
  bordered = false,
}: {
  items: TabItem[];
  active: string;
  onChange: (key: string) => void;
  wrap?: boolean;
  size?: keyof typeof SIZES;
  bordered?: boolean;
}) {
  return (
    <div className={`flex gap-1 ${wrap ? "flex-wrap" : ""}`}>
      {items.map((t) => {
        const isActive = t.key === active;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`rounded-full ${SIZES[size]} ${bordered ? "border border-[#EFDCE1]" : ""}`}
            style={{ background: isActive ? "#E0356F" : "transparent", color: isActive ? "#fff" : "#6F5A63" }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export { Tabs };
