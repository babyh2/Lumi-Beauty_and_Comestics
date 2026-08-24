import { ORDER_TIMELINE } from "@/lib/mock-data";

export default function OrderTimeline({ onCount }: { onCount: number }) {
  if (onCount === 0) return null;

  return (
    <>
      {/* Below sm, 5 steps at their horizontal minimum width don't fit a 390px
          screen without cutting off the first/last label — a vertical column
          with a connector line reads cleanly at any width instead. */}
      <div className="flex flex-col sm:hidden">
        {ORDER_TIMELINE.map((t, i) => {
          const on = i < onCount;
          const isLast = i === ORDER_TIMELINE.length - 1;
          return (
            <div key={t.label} className="flex gap-3.5 pb-6 last:pb-0">
              <div className="relative flex-none">
                <span
                  className="relative z-10 block h-[13px] w-[13px] rounded-full"
                  style={{ background: on ? "#E0356F" : "#EFDCE1" }}
                />
                {!isLast ? (
                  <span
                    className="absolute left-1/2 top-[13px] bottom-[-24px] w-[2px] -translate-x-1/2"
                    style={{ background: on ? "#E9BFCA" : "#F4E1E6" }}
                  />
                ) : null}
              </div>
              <div className="-mt-0.5">
                <div className="text-[13.5px] font-bold" style={{ color: on ? "#2E1B23" : "#8A6B72" }}>
                  {t.label}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#8A6B72]">{t.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden items-start overflow-x-auto sm:flex">
        {ORDER_TIMELINE.map((t, i) => {
          const on = i < onCount;
          return (
            <div key={t.label} className="relative flex min-w-[110px] flex-1 flex-col items-center gap-[11px]">
              {i < ORDER_TIMELINE.length - 1 ? (
                <span
                  className="absolute left-1/2 top-[7px] h-0.5 w-full"
                  style={{ background: on ? "#E9BFCA" : "#F4E1E6" }}
                />
              ) : null}
              <span
                className="relative z-10 block h-[15px] w-[15px] flex-none rounded-full"
                style={{ background: on ? "#E0356F" : "#EFDCE1" }}
              />
              <span className="text-center text-[13.5px] font-bold" style={{ color: on ? "#2E1B23" : "#8A6B72" }}>
                {t.label}
              </span>
              <span className="text-center text-xs font-medium text-[#8A6B72]">{t.time}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
