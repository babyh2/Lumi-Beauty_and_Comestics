import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumb({
  items,
  className = "",
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <div className={`text-[13px] font-medium text-[#6B4F58] ${className}`}>
      {items.map((c, i) => (
        <span key={c.label}>
          {i > 0 ? <span className="text-[#C9B2B8]"> / </span> : null}
          {c.href ? (
            <Link href={c.href} className="text-[#6B4F58] hover:text-[#E0356F]">
              {c.label}
            </Link>
          ) : (
            <span className={i === items.length - 1 ? "text-[#1A1013]" : ""}>
              {c.label}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export { Breadcrumb };
