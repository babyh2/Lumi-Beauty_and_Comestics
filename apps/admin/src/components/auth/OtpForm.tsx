"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, findUserByEmail } from "@lumi/shared";
import { useAuthStore } from "@/store/authStore";

export default function OtpForm({ email }: { email: string }) {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (i: number, value: string) => {
    const v = value.replace(/\D/g, "").slice(-1);
    setDigits((d) => d.map((x, idx) => (idx === i ? v : x)));
    if (v && i < 5) inputRefs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputRefs.current[i - 1]?.focus();
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const user = findUserByEmail(email);
        if (!user) {
          setError("No account found for this email.");
          return;
        }
        if (user.role !== "admin") {
          setError("This account does not have admin access.");
          return;
        }
        setError("");
        login(user.email, user.name, user.role);
        router.push("/");
      }}
      className="flex flex-col gap-[18px]"
    >
      <div className="flex justify-between gap-2.5">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            inputMode="numeric"
            maxLength={1}
            className="h-14 w-full rounded-xl border border-[#EFDCE1] text-center text-xl font-bold outline-none focus:border-[#E0356F]"
          />
        ))}
      </div>
      {error ? <div className="text-[13.5px] font-semibold text-[#DC2626]">{error}</div> : null}
      <Button type="submit" variant="primary" fullWidth>
        Verify &amp; continue
      </Button>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        Didn&apos;t get a code?{" "}
        <button
          type="button"
          onClick={() => setResent(true)}
          className="font-semibold text-[#E0356F]"
        >
          Resend
        </button>
        {resent ? <span className="ml-1.5 text-[#178A4C]">Sent.</span> : null}
      </div>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        <Link href="/auth/login" className="font-semibold text-[#E0356F]">
          Back to sign in
        </Link>
      </div>
    </form>
  );
}
