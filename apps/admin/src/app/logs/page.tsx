"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/layout/PageShell";
import { ACTIVITY_LOGS } from "@/lib/mock-data";

const ADMINS = Array.from(new Set(ACTIVITY_LOGS.map((l) => l.admin)));
const ACTION_PREFIXES = Array.from(new Set(ACTIVITY_LOGS.map((l) => `${l.action.split(".")[0]}.*`)));

export default function LogsPage() {
  const [admin, setAdmin] = useState("");
  const [actionPrefix, setActionPrefix] = useState("");

  const filtered = useMemo(
    () =>
      ACTIVITY_LOGS.filter((l) => {
        if (admin && l.admin !== admin) return false;
        if (actionPrefix && !l.action.startsWith(actionPrefix.replace(".*", "."))) return false;
        return true;
      }),
    [admin, actionPrefix]
  );

  return (
    <PageShell title="Activity log" subtitle="Every admin action, newest first">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <select
          value={admin}
          onChange={(e) => setAdmin(e.target.value)}
          className="rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] text-[13px] font-semibold"
        >
          <option value="">All admins</option>
          {ADMINS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <select
          value={actionPrefix}
          onChange={(e) => setActionPrefix(e.target.value)}
          className="rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] text-[13px] font-semibold"
        >
          <option value="">All actions</option>
          {ACTION_PREFIXES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <input
          defaultValue="Jan 1 – Jan 31, 2026"
          className="w-[200px] rounded-full border border-[#F2E4E7] bg-white px-[18px] py-[11px] text-[13px] font-semibold outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white px-6">
        <div className="grid grid-cols-[150px_170px_1fr_130px] gap-3.5 border-b border-[#F4E7EA] py-4 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
          <span>Time</span>
          <span>Action</span>
          <span>Entity &amp; details</span>
          <span>Admin</span>
        </div>
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#8C7178]">No activity matches these filters.</div>
        ) : (
          filtered.map((l, i) => (
            <div
              key={i}
              className="grid grid-cols-[150px_170px_1fr_130px] items-center gap-3.5 border-b border-[#F8F0F2] py-3.5"
            >
              <span className="text-[12.5px] font-medium text-[#8C7178]">{l.time}</span>
              <span className="font-mono text-[12.5px] font-semibold text-[#E0356F]">{l.action}</span>
              <span className="text-[13px] font-medium text-[#3F2A31]">{l.detail}</span>
              <span className="flex items-center gap-2.5">
                <span className="block h-[26px] w-[26px] rounded-full bg-[#F1DDE1]" />
                <span className="text-[12.5px] font-semibold text-[#1A1013]">{l.admin}</span>
              </span>
            </div>
          ))
        )}
      </div>
    </PageShell>
  );
}
