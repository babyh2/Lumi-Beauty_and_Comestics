"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import Badge from "@/components/Badge";
import { CUSTOMERS as INITIAL_CUSTOMERS } from "@/lib/mock-data";

export default function CustomersPage() {
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return customers.filter((c) => {
      if (needle && !c.name.toLowerCase().includes(needle) && !c.email.toLowerCase().includes(needle)) return false;
      if (status && c.status !== status) return false;
      return true;
    });
  }, [customers, q, status]);

  const [sentEmails, setSentEmails] = useState<Set<string>>(new Set());

  const handleAction = (email: string) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.email !== email) return c;
        if (c.status === "Unverified") return c;
        const nowActive = c.status !== "Active";
        return {
          ...c,
          status: nowActive ? "Active" : "Inactive",
          tone: nowActive ? "green" : "grey",
          action: nowActive ? "Deactivate" : "Activate",
        };
      })
    );
    const target = customers.find((c) => c.email === email);
    if (target?.status === "Unverified") {
      setSentEmails((prev) => new Set(prev).add(email));
    }
  };

  return (
    <PageShell title="Customers" subtitle="1,234 registered customers">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex w-[300px] items-center gap-2.5 rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] focus-within:border-[#E0356F] focus-within:ring-2 focus-within:ring-[#E0356F]/20">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A9949A" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4.3-4.3" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search customers"
            className="flex-1 border-0 bg-transparent text-[13.5px]"
            style={{ outline: "none" }}
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-full border border-[#F2E4E7] bg-white px-4 py-[11px] text-[13px] font-semibold"
        >
          <option value="">Status: all</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Unverified">Unverified</option>
        </select>
        <span className="ml-auto text-[13px] font-medium text-[#8C7178]">1,234 customers · 86 new this month</span>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white px-6">
        <div className="grid grid-cols-[1fr_220px_90px_110px_90px_130px] gap-3.5 border-b border-[#F4E7EA] py-4 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#9B848B]">
          <span>Customer</span>
          <span>Email</span>
          <span className="text-right">Orders</span>
          <span className="text-right">Spend</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#8C7178]">No customers match this search.</div>
        ) : (
          filtered.map((c) => (
            <div
              key={c.email}
              className="grid grid-cols-[1fr_220px_90px_110px_90px_130px] items-center gap-3.5 border-b border-[#F8F0F2] py-3.5"
            >
              <span className="flex min-w-0 items-center gap-[11px]">
                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[#F1DDE1] text-xs font-extrabold text-[#B81C54]">
                  {c.initials}
                </span>
                <span className="text-sm font-bold text-[#1A1013]">{c.name}</span>
              </span>
              <span className="truncate text-[13px] font-medium text-[#7C6670]">{c.email}</span>
              <span className="text-right text-[13.5px] font-bold text-[#1A1013]">{c.orders}</span>
              <span className="text-right text-[13.5px] font-bold text-[#1A1013]">{c.spend}</span>
              <span>
                <Badge tone={c.tone}>{c.status}</Badge>
              </span>
              <span className="flex justify-end gap-[7px]">
                <Link
                  href={`/orders?customer=${encodeURIComponent(c.name)}`}
                  className="rounded-[9px] border border-[#F2E4E7] bg-white px-3 py-[7px] text-[11.5px] font-bold text-[#E0356F] hover:bg-[#FDF7F8]"
                >
                  View
                </Link>
                <button
                  onClick={() => handleAction(c.email)}
                  disabled={c.status === "Unverified" && sentEmails.has(c.email)}
                  className="rounded-[9px] border border-[#F2E4E7] bg-white px-3 py-[7px] text-[11.5px] font-bold text-[#8C7178] hover:bg-[#FBEAEE] hover:text-[#A03A52] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {c.status === "Unverified" && sentEmails.has(c.email) ? "Sent ✓" : c.action}
                </button>
              </span>
            </div>
          ))
        )}
      </div>
    </PageShell>
  );
}
