"use client";

import { useEffect, useState } from "react";
import ChatWindow from "./ChatWindow";
import type { Msg } from "./ChatMessage";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sent, setSent] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      who: "bot",
      text: 'Hi! Tell me what you are looking for — a shade, a brand, a budget. Ví dụ: "tìm son môi đỏ dưới 20 đô".',
    },
  ]);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener("lumi:open-chat", openHandler);
    return () => window.removeEventListener("lumi:open-chat", openHandler);
  }, []);

  // Below md the chat takes the whole viewport, so the page behind it must not
  // scroll. On desktop it is a floating panel and the page stays scrollable —
  // the listener keeps that true across a resize.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      document.body.style.overflow = desktop.matches ? previous : "hidden";
    };
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", sync);
    };
  }, [open]);

  const send = (text: string) => {
    setMsgs((m) => [
      ...m,
      { who: "me", text },
      { who: "bot", text: "Mình tìm thấy 25 sản phẩm lipstick màu đỏ dưới $20. Đây là 2 gợi ý tốt nhất:" },
    ]);
    setInput("");
    setSent(true);
  };

  return (
    <>
      {open ? (
        <ChatWindow
          msgs={msgs}
          showCards={sent}
          input={input}
          onInputChange={setInput}
          onSend={send}
          onClose={() => setOpen(false)}
        />
      ) : null}

      {/* No floating button on mobile — the bottom tab bar has an Assistant tab
          and a FAB would collide with the sticky action bars. */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-7 right-7 z-[60] hidden items-center gap-2.5 rounded-full bg-[#E0356F] px-6 py-[15px] text-[15px] font-bold text-white shadow-[0_10px_28px_rgba(168,74,102,0.36)] hover:bg-[#B81C54] md:flex"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
          <path d="M20 12a8 8 0 01-8 8H7l-3 2 1-4a8 8 0 1115-6z" />
        </svg>
        {open ? "Close chat" : "Chat with us"}
      </button>
    </>
  );
}
