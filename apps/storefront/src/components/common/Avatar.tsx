const SIZES: Record<string, string> = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-base",
  lg: "h-[76px] w-[76px] text-[22px]",
};

export default function Avatar({
  initials,
  size = "md",
  bg = "#F1DDE1",
  color = "#B81C54",
}: {
  initials?: string;
  size?: keyof typeof SIZES;
  bg?: string;
  color?: string;
}) {
  return (
    <span
      className={`grid flex-none place-items-center rounded-full font-extrabold ${SIZES[size]}`}
      style={{ background: bg, color }}
    >
      {initials}
    </span>
  );
}

export { Avatar };
