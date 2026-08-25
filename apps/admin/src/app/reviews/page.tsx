"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/layout/PageShell";
import PillTabs from "@/components/PillTabs";
import Badge from "@/components/Badge";
import { MOD_REVIEWS, REVIEW_TABS } from "@/lib/mock-data";

export default function ReviewsPage() {
  const [tab, setTab] = useState("Pending");
  const [reviews, setReviews] = useState(MOD_REVIEWS);

  const filtered = useMemo(
    () => (tab === "All" ? reviews : reviews.filter((r) => r.status === tab)),
    [tab, reviews]
  );
  const pendingCount = reviews.filter((r) => r.status === "Pending").length;

  const setStatus = (product: string, status: "Approved" | "Rejected") =>
    setReviews((prev) =>
      prev.map((r) => (r.product === product ? { ...r, status, tone: status === "Approved" ? "green" : "rose" } : r))
    );

  return (
    <PageShell title="Reviews" subtitle={`${pendingCount} awaiting moderation`}>
      <div className="mb-5">
        <PillTabs items={REVIEW_TABS} active={tab} onChange={setTab} bordered />
      </div>
      <div className="flex flex-col gap-3.5">
        {filtered.length === 0 ? (
          <div className="rounded-[18px] border border-[#F2E4E7] bg-white py-10 text-center text-sm text-[#8C7178]">
            Nothing here.
          </div>
        ) : (
          filtered.map((r) => (
            <div
              key={r.product + r.author}
              className="flex items-start gap-[18px] rounded-[18px] border border-[#F2E4E7] bg-white p-[22px_24px]"
            >
              <span
                className="block h-14 w-14 flex-none rounded-xl"
                style={{ background: "repeating-linear-gradient(45deg,#F3E2E5 0 6px,#FAF2F3 6px 12px)" }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[15px] font-bold text-[#1A1013]">{r.product}</span>
                  <span className="text-[13px] tracking-[1.5px] text-[#E0A400]">{r.stars}</span>
                  <Badge tone={r.tone}>{r.status}</Badge>
                  <span className="text-[12.5px] font-medium text-[#8C7178]">
                    by {r.author} · {r.date}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5B444C]">{r.text}</p>
              </div>
              <div className="flex flex-none flex-col gap-2">
                <button
                  onClick={() => setStatus(r.product, "Approved")}
                  className="rounded-[10px] bg-[#E8F4EC] px-[18px] py-[9px] text-[12.5px] font-bold text-[#2F7350] hover:bg-[#D5EDDF]"
                >
                  Approve
                </button>
                <button
                  onClick={() => setStatus(r.product, "Rejected")}
                  className="rounded-[10px] bg-[#FBEAEE] px-[18px] py-[9px] text-[12.5px] font-bold text-[#A03A52] hover:bg-[#F6C9D4]"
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
