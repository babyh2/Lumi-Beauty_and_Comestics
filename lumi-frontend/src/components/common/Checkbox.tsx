export default function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      className={`grid h-[17px] w-[17px] flex-none place-items-center rounded-[4px] border-[1.5px] transition-colors ${
        checked ? "border-[#E0356F] bg-[#E0356F]" : "border-[#E5B9C4] bg-white"
      }`}
    >
      {checked ? (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      ) : null}
    </span>
  );
}

export { Checkbox };
