export interface Msg {
  who: "bot" | "me";
  text: string;
}

export default function ChatMessage({ message }: { message: Msg }) {
  const isMe = message.who === "me";
  return (
    <div
      className={`max-w-[82%] rounded-2xl px-[15px] py-[11px] text-sm leading-[1.55] ${
        isMe ? "self-end bg-[#E0356F] text-white" : "self-start bg-white text-[#3F2A31]"
      }`}
    >
      {message.text}
    </div>
  );
}
