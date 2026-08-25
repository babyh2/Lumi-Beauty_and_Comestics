import { TONE_STYLES, type BadgeTone } from "@/lib/mock-data";

export default function Badge({ tone, children }: { tone: BadgeTone; children: React.ReactNode }) {
  const { bg, fg } = TONE_STYLES[tone];
  return (
    <span
      className="rounded-full px-[11px] py-[5px] text-[11.5px] font-bold"
      style={{ background: bg, color: fg }}
    >
      {children}
    </span>
  );
}
