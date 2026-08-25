const VARIANTS: Record<string, [string, string]> = {
  default: ["#F7EDEF", "#FCF7F8"],
  hero: ["#F5E2E6", "#FAEDEF"],
  cart: ["#F3E2E5", "#FAF2F3"],
  lifestyle: ["#F1D5DB", "#F7E4E8"],
};

export default function ImagePlaceholder({
  label,
  variant = "default",
  className = "",
  textClassName = "text-[11px]",
}: {
  label?: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  textClassName?: string;
}) {
  const [a, b] = VARIANTS[variant];
  return (
    <div
      className={`grid place-items-center ${className}`}
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, ${a} 0 9px, ${b} 9px 18px)`,
      }}
    >
      {label ? (
        <span className={`font-mono text-[#8A6B72] ${textClassName}`}>{label}</span>
      ) : null}
    </div>
  );
}
