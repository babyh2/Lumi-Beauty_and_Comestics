export default function DashboardStats({ orderCount }: { orderCount?: number }) {
  const stats = [
    { label: "Orders", value: String(orderCount ?? 12) },
    { label: "Reviews written", value: "8" },
    { label: "Suggestions", value: "3" },
    { label: "Lifetime spend", value: "$567" },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 sm:mb-[30px] sm:gap-[18px] lg:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-[13px] border border-[#F2E4E7] bg-white px-[15px] py-[13px] sm:rounded-2xl sm:px-[22px] sm:py-[20px]"
        >
          <div className="text-[11px] font-medium text-[#6B4F58] sm:text-[13px]">{s.label}</div>
          <div className="mt-1.5 text-[19px] font-extrabold text-[#1A1013] sm:mt-2.5 sm:text-[28px]">{s.value}</div>
        </div>
      ))}
    </div>
  );
}
