export default function QuantitySelector({
  value,
  onChange,
  compact = false,
}: {
  value: number;
  onChange: (next: number) => void;
  compact?: boolean;
}) {
  const btnSize = compact ? "h-[38px] w-9" : "h-11 w-[42px]";
  const valueWidth = compact ? "w-[34px]" : "w-[46px]";

  return (
    <div className="flex items-center overflow-hidden rounded-full border border-[#EFDCE1]">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        className={`${btnSize} bg-white text-lg text-[#6F5A63] hover:bg-[#FBEAEE]`}
      >
        −
      </button>
      <span className={`${valueWidth} text-center text-sm font-bold`}>{value}</span>
      <button onClick={() => onChange(value + 1)} className={`${btnSize} bg-white text-lg text-[#6F5A63] hover:bg-[#FBEAEE]`}>
        +
      </button>
    </div>
  );
}
