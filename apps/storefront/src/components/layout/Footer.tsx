import { FOOTER_COLUMNS } from "@/lib/mock-data";

export default function Footer() {
  return (
    <footer className="bg-[#1A1013] px-10 pb-[34px] pt-14 text-white">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-11 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-[7px]">
            <span className="text-[22px] font-extrabold text-white">Lumi</span>
            <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-[#E85D93]" />
            <span className="mt-[3px] text-xs font-semibold uppercase tracking-[0.16em] text-[#E85D93]">
              Beauty
            </span>
          </div>
          <p className="max-w-[300px] text-sm leading-[1.7] text-white/60">
            931 makeup products from 57 brands, with shade filters and an assistant that actually understands
            what you ask.
          </p>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <div className="mb-4 text-sm font-bold text-white">{col.title}</div>
            <div className="flex flex-col gap-[11px]">
              {col.links.map((label) => (
                <a key={label} href="#" className="text-sm text-white/60 hover:text-white">
                  {label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-[38px] flex max-w-[1360px] flex-col gap-2 border-t border-white/10 pt-[22px] text-[13px] text-white/45 sm:flex-row sm:justify-between">
        <span>© 2026 Lumi Beauty. All rights reserved.</span>
        <span>Terms · Privacy · Cookies</span>
      </div>
    </footer>
  );
}

export { Footer };
