import type { SelectHTMLAttributes } from "react";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { label: string; value?: string }[];
}

export default function Select({ label, options, className = "", id, ...rest }: SelectProps) {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block">
      {label ? (
        <span className="mb-[7px] block text-[13px] font-semibold text-[#4A343C]">{label}</span>
      ) : null}
      <select
        id={selectId}
        className={`w-full cursor-pointer rounded-xl border border-[#EFDCE1] bg-white px-[15px] py-3.5 text-[15px] outline-none ${className}`}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value ?? o.label} value={o.value ?? o.label}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export { Select };
