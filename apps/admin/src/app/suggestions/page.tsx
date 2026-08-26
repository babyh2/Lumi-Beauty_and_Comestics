"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/layout/PageShell";
import PillTabs from "@/components/PillTabs";
import Badge from "@/components/Badge";
import { SUGGESTIONS, SUGGESTION_TABS, type BadgeTone } from "@/lib/mock-data";

const TONE_BY_STATUS: Record<string, BadgeTone> = {
  Pending: "amber",
  Reviewing: "blue",
  Approved: "green",
  Rejected: "rose",
};

export default function SuggestionsPage() {
  const [tab, setTab] = useState("Pending");
  const [items, setItems] = useState(SUGGESTIONS);

  const filtered = useMemo(() => items.filter((s) => s.status === tab), [tab, items]);
  const pendingCount = items.filter((s) => s.status === "Pending").length;

  const setStatus = (name: string, status: keyof typeof TONE_BY_STATUS) =>
    setItems((prev) =>
      prev.map((s) => (s.name === name ? { ...s, status: status as typeof s.status, tone: TONE_BY_STATUS[status] } : s))
    );

  return (
    <PageShell title="Product suggestions" subtitle={`${pendingCount} suggestions to review`}>
      <div className="mb-5">
        <PillTabs items={SUGGESTION_TABS} active={tab} onChange={setTab} bordered />
      </div>
      <div className="grid grid-cols-2 gap-[18px]">
        {filtered.length === 0 ? (
          <div className="col-span-2 rounded-[18px] border border-[#F2E4E7] bg-white py-10 text-center text-sm text-[#8C7178]">
            Nothing here.
          </div>
        ) : (
          filtered.map((s) => (
            <div key={s.name} className="rounded-[18px] border border-[#F2E4E7] bg-white p-[22px]">
              <div className="flex items-start gap-3.5">
                <span
                  className="block h-14 w-14 flex-none rounded-xl"
                  style={{ background: "repeating-linear-gradient(45deg,#F3E2E5 0 6px,#FAF2F3 6px 12px)" }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15.5px] font-bold text-[#1A1013]">{s.name}</span>
                  <span className="mt-1 block text-[12.5px] font-medium text-[#8C7178]">
                    {s.brand} · suggested by {s.by}
                  </span>
                </span>
                <Badge tone={s.tone}>{s.status}</Badge>
              </div>
              <p className="my-3.5 text-[13.5px] leading-[1.6] text-[#5B444C]">{s.note}</p>
              <input
                placeholder="Admin note…"
                className="mb-3 w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-[11px] text-[13px] outline-none"
              />
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setStatus(s.name, "Approved")}
                  className="rounded-[10px] bg-[#E0356F] px-[18px] py-2.5 text-[12.5px] font-bold text-white hover:bg-[#B81C54]"
                >
                  Approve
                </button>
                <button
                  onClick={() => setStatus(s.name, "Reviewing")}
                  className="rounded-[10px] border border-[#F2E4E7] bg-white px-[18px] py-2.5 text-[12.5px] font-bold text-[#7C6670] hover:bg-[#FDF7F8]"
                >
                  Mark reviewing
                </button>
                <button
                  onClick={() => setStatus(s.name, "Rejected")}
                  className="rounded-[10px] bg-[#FBEAEE] px-[18px] py-2.5 text-[12.5px] font-bold text-[#A03A52] hover:bg-[#F6C9D4]"
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </PageShell>
  );
}
