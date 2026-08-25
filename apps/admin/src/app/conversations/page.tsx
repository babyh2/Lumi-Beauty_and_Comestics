"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import { CONVERSATIONS as INITIAL_CONVERSATIONS } from "@/lib/mock-data";

export default function ConversationsPage() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(0);
  const [reply, setReply] = useState("");
  const active = conversations.find((c) => c.id === activeId) ?? conversations[0];

  const send = () => {
    const text = reply.trim();
    if (!text) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, unread: 0, last: text, time: "now", msgs: [...c.msgs, { who: "bot", text }] }
          : c
      )
    );
    setReply("");
  };

  return (
    <PageShell title="Conversations" subtitle={`${conversations.filter((c) => c.unread > 0).length} open chats from the shade assistant`}>
      <div className="grid h-[640px] grid-cols-[320px_1fr] overflow-hidden rounded-[18px] border border-[#F2E4E7] bg-white">
        <div className="overflow-auto border-r border-[#F2E4E7]">
          {conversations.map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setActiveId(c.id);
                if (c.unread) setConversations((prev) => prev.map((x) => (x.id === c.id ? { ...x, unread: 0 } : x)));
              }}
              className="flex cursor-pointer items-start gap-3 border-b border-[#F8F0F2] p-[16px_18px]"
              style={{ background: c.id === activeId ? "#FBEAEE" : "transparent" }}
            >
              <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-[#F1DDE1] text-[13px] font-extrabold text-[#B81C54]">
                {c.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="text-[13.5px] font-bold text-[#1A1013]">{c.name}</span>
                  <span className="ml-auto text-[11px] font-medium text-[#8C7178]">{c.time}</span>
                </span>
                <span className="mt-0.5 block truncate text-[12.5px] font-medium text-[#7C6670]">{c.last}</span>
              </span>
              {c.unread ? (
                <span className="grid h-[19px] w-[19px] flex-none place-items-center rounded-full bg-[#E0356F] text-[10.5px] font-bold text-white">
                  {c.unread}
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <div className="border-b border-[#F2E4E7] p-[16px_20px] text-[15px] font-extrabold text-[#1A1013]">
            {active.name}
          </div>
          <div className="flex flex-1 flex-col gap-3 overflow-auto bg-[#FDF7F8] p-5">
            {active.msgs.map((m, i) => (
              <div
                key={i}
                className="max-w-[60%] rounded-2xl p-[11px_15px] text-sm leading-[1.55]"
                style={{
                  alignSelf: m.who === "user" ? "flex-start" : "flex-end",
                  background: m.who === "user" ? "#fff" : "#FBEAEE",
                  color: "#1A1013",
                }}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2.5 border-t border-[#F2E4E7] p-[14px_18px]">
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Reply as admin…"
              className="flex-1 rounded-full border border-[#F2E4E7] px-4 py-3 text-sm outline-none"
            />
            <button
              onClick={send}
              disabled={!reply.trim()}
              className="rounded-full bg-[#E0356F] px-[22px] py-3 text-[13.5px] font-bold text-white hover:bg-[#B81C54] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
