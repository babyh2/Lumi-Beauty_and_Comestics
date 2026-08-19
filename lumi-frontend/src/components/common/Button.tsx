"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "tint" | "dark" | "ghost";
type Size = "md" | "lg" | "icon";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-[#E0356F] text-white hover:bg-[#B81C54]",
  outline: "border-[1.5px] border-[#E9BFCA] bg-white text-[#E0356F] hover:bg-[#FDF1F3]",
  tint: "bg-[#FBEAEE] text-[#E0356F] hover:bg-[#E0356F] hover:text-white",
  dark: "bg-[#1A1013] text-white hover:bg-[#332226]",
  ghost: "bg-transparent text-[#E0356F] hover:bg-white/55",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4 text-base",
  icon: "h-14 w-14 p-0",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  href?: string;
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  href,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

export { Button };
