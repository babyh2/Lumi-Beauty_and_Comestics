import ChatMessage, { type Msg } from "./ChatMessage";
import ChatProductCard from "./ChatProductCard";
import ChatInput from "./ChatInput";
import { queryProducts } from "@/lib/catalog";

const QUICK_CHIPS = ["Tìm son môi đỏ dưới $20", "Phấn nền cho da dầu", "Mascara không trôi"];
const RECOMMENDED = queryProducts({ types: ["lipstick"], sort: "Highest rated", perPage: 2 }).items;

export default function ChatWindow({
  msgs,
  showCards,
  input,
  onInputChange,
  onSend,
  onClose,
}: {
  msgs: Msg[];
  showCards: boolean;
  input: string;
  onInputChange: (v: string) => void;
  onSend: (text: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[75] flex flex-col overflow-hidden bg-white md:inset-auto md:bottom-[92px] md:right-7 md:h-auto md:w-[372px] md:max-w-[92vw] md:rounded-[20px] md:border md:border-[#F2E4E7] md:shadow-[0_22px_54px_rgba(46,27,35,0.24)]">
      <div className="flex flex-none items-center gap-[11px] bg-[#E0356F] px-[18px] py-4">
        <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white/20 text-[15px]">✦</span>
        <span className="flex-1">
          <span className="block text-[15px] font-bold text-white">Shade Assistant</span>
          <span className="block text-xs font-medium text-white/75">Usually replies instantly</span>
        </span>
        <button
          onClick={onClose}
          className="grid h-7 w-7 place-items-center rounded-full bg-white/20 text-white"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-auto bg-[#FDF7F8] p-[18px] md:max-h-[330px] md:flex-none">
        {msgs.map((m, i) => (
          <ChatMessage key={i} message={m} />
        ))}

        {showCards ? (
          <div className="flex flex-col gap-[9px]">
            {RECOMMENDED.map((p) => (
              <ChatProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-[7px]">
          {QUICK_CHIPS.map((label) => (
            <button
              key={label}
              onClick={() => onSend(label)}
              className="rounded-full border border-[#E9BFCA] bg-white px-[13px] py-[7px] text-xs font-semibold text-[#E0356F] hover:bg-[#FBEAEE]"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ChatInput value={input} onChange={onInputChange} onSend={() => onSend(input.trim())} />
    </div>
  );
}
