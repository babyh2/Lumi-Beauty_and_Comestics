"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import { NOTIFICATION_TOGGLES } from "@/lib/mock-data";

const DEFAULT_FORM = {
  storeName: "Lumi Beauty",
  supportEmail: "support@lumi.beauty",
  currency: "USD ($)",
  freeShippingThreshold: "50.00",
  greeting: "Hi! Tell me what you are looking for — a shade, a brand, a budget.",
  quickReplies: "Tìm son môi đỏ dưới $20, Phấn nền cho da dầu, Mascara không trôi",
};

export default function SettingsPage() {
  const [toggles, setToggles] = useState(NOTIFICATION_TOGGLES);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const flip = (label: string) =>
    setToggles((prev) => prev.map((t) => (t.label === label ? { ...t, on: !t.on } : t)));

  const setField = (key: keyof typeof DEFAULT_FORM) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setSavedAt(null);
  };

  const save = () => setSavedAt(Date.now());
  const discard = () => {
    setForm(DEFAULT_FORM);
    setSavedAt(null);
  };

  return (
    <PageShell title="Settings" subtitle="Store, notifications and chatbot">
      <div className="flex max-w-[840px] flex-col gap-5">
        <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
          <div className="mb-5 text-base font-extrabold text-[#1A1013]">Store settings</div>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Store name</span>
              <input
                value={form.storeName}
                onChange={setField("storeName")}
                className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Support email</span>
              <input
                value={form.supportEmail}
                onChange={setField("supportEmail")}
                className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Currency</span>
              <select
                value={form.currency}
                onChange={setField("currency")}
                className="w-full rounded-[11px] border border-[#F2E4E7] bg-white px-3.5 py-3 text-sm outline-none"
              >
                <option>USD ($)</option>
                <option>VND (₫)</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">
                Free shipping threshold
              </span>
              <input
                value={form.freeShippingThreshold}
                onChange={setField("freeShippingThreshold")}
                className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
              />
            </label>
          </div>
        </div>

        <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
          <div className="mb-1.5 text-base font-extrabold text-[#1A1013]">Notifications &amp; automation</div>
          <div className="mb-[18px] text-[13px] font-medium text-[#8C7178]">
            Emails sent from the store, and what the system does automatically.
          </div>
          <div className="flex flex-col gap-3">
            {toggles.map((t) => (
              <label
                key={t.label}
                className="flex cursor-pointer items-center gap-3.5 rounded-xl border border-[#F4E7EA] p-[14px_16px]"
              >
                <span className="flex-1">
                  <span className="block text-[13.5px] font-bold text-[#1A1013]">{t.label}</span>
                  <span className="mt-0.5 block text-[12.5px] font-medium text-[#8C7178]">{t.note}</span>
                </span>
                <span
                  onClick={() => flip(t.label)}
                  className="block h-[25px] w-11 flex-none rounded-full p-[3px]"
                  style={{ background: t.on ? "#E0356F" : "#E4D3D7" }}
                >
                  <span
                    className="block h-[19px] w-[19px] rounded-full bg-white transition-[margin]"
                    style={{ marginLeft: t.on ? "19px" : "0px" }}
                  />
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-[18px] border border-[#F2E4E7] bg-white p-6">
          <div className="mb-[18px] text-base font-extrabold text-[#1A1013]">Chatbot</div>
          <label className="mb-4 block">
            <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Greeting message</span>
            <textarea
              rows={2}
              value={form.greeting}
              onChange={setField("greeting")}
              className="w-full resize-y rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-[7px] block text-[12.5px] font-semibold text-[#4A343C]">Quick-reply chips</span>
            <input
              value={form.quickReplies}
              onChange={setField("quickReplies")}
              className="w-full rounded-[11px] border border-[#F2E4E7] px-3.5 py-3 text-sm outline-none"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={save}
            className="rounded-full bg-[#E0356F] px-[30px] py-[14px] text-[14.5px] font-bold text-white hover:bg-[#B81C54]"
          >
            Save settings
          </button>
          <button
            onClick={discard}
            className="rounded-full border border-[#F2E4E7] bg-white px-[26px] py-[14px] text-[14.5px] font-bold text-[#7C6670]"
          >
            Discard
          </button>
          {savedAt ? <span className="text-[13px] font-bold text-[#178A4C]">Saved</span> : null}
        </div>
      </div>
    </PageShell>
  );
}
