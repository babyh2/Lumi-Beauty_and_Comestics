import type { ReactNode } from "react";
import Avatar from "@/components/common/Avatar";

export default function Sidebar({
  initials,
  name,
  subtitle,
  children,
  footer,
}: {
  initials: string;
  name: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <aside className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
      <div className="flex items-center gap-[13px] border-b border-[#F4E7EA] pb-5">
        <Avatar initials={initials} size="md" />
        <span>
          <span className="block text-[15px] font-bold text-[#1A1013]">
            {name}
          </span>
          <span className="mt-[3px] block text-[12.5px] font-medium text-[#6B4F58]">
            {subtitle}
          </span>
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-1">{children}</div>
      {footer}
    </aside>
  );
}

export { Sidebar };
