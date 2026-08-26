export default function ChatInput({
  value,
  onChange,
  onSend,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
}) {
  return (
    <div className="flex flex-none items-center gap-[9px] border-t border-[#F2E4E7] bg-white p-[13px] pb-[max(13px,env(safe-area-inset-bottom))] md:pb-[13px]">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && value.trim() && onSend()}
        placeholder="Tìm son môi đỏ dưới $20..."
        className="flex-1 rounded-full border border-[#EFDCE1] px-4 py-[11px] text-sm outline-none"
      />
      <button
        onClick={() => value.trim() && onSend()}
        className="grid h-10 w-10 place-items-center rounded-full bg-[#E0356F] text-white hover:bg-[#B81C54]"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
          <path d="M4 12h15" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
