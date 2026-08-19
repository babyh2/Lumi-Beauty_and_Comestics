import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  span2?: boolean;
}

export function Input({ label, hint, span2, className = "", id, ...rest }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className={`block ${span2 ? "sm:col-span-2" : ""}`}>
      {label ? (
        <span className="mb-[7px] block text-[13px] font-semibold text-[#4A343C]">
          {label} {hint ? <span className="font-medium text-[#8A6B72]">{hint}</span> : null}
        </span>
      ) : null}
      <input
        id={inputId}
        className={`w-full rounded-xl border border-[#EFDCE1] px-[15px] py-3.5 text-[15px] outline-none ${className}`}
        {...rest}
      />
    </label>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  span2?: boolean;
}

export function Textarea({ label, hint, span2, className = "", id, ...rest }: TextareaProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className={`block ${span2 ? "sm:col-span-2" : ""}`}>
      {label ? (
        <span className="mb-[7px] block text-[13px] font-semibold text-[#4A343C]">
          {label} {hint ? <span className="font-medium text-[#8A6B72]">{hint}</span> : null}
        </span>
      ) : null}
      <textarea
        id={inputId}
        className={`w-full resize-y rounded-xl border border-[#EFDCE1] px-[15px] py-3.5 text-[15px] outline-none ${className}`}
        {...rest}
      />
    </label>
  );
}

export default Input;
