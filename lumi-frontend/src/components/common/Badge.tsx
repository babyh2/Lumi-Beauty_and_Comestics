export default function Badge({
  children,
  bg,
  color,
  size = "md",
}: {
  children: React.ReactNode;
  bg: string;
  color: string;
  size?: "sm" | "md";
}) {
  const sizeClasses = size === "sm" ? "px-3 py-1 text-[11.5px]" : "px-[13px] py-1.5 text-xs";
  return (
    <span className={`rounded-full font-bold ${sizeClasses}`} style={{ background: bg, color }}>
      {children}
    </span>
  );
}

export { Badge };
