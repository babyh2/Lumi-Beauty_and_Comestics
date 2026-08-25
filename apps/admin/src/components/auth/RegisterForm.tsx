"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@lumi/shared";

const FIELDS: { label: string; type: string; span2?: boolean }[] = [
  { label: "First name", type: "text" },
  { label: "Last name", type: "text" },
  { label: "Email", type: "email", span2: true },
  { label: "Phone", type: "tel", span2: true },
  { label: "Password", type: "password" },
  { label: "Confirm", type: "password" },
];

export default function RegisterForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/auth/verify-email");
      }}
    >
      <div className="grid grid-cols-2 gap-3.5">
        {FIELDS.map((f) => (
          <Input key={f.label} label={f.label} type={f.type} span2={f.span2} />
        ))}
      </div>
      <label className="my-5 flex cursor-pointer items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#4A343C]">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#E0356F]" />
        I agree to the Terms of Service and Privacy Policy
      </label>
      <Button type="submit" variant="primary" fullWidth>
        Create account
      </Button>
      <div className="mt-3 text-center text-[12px] font-medium text-[#8C7178]">
        New admin accounts need to be approved before they can sign in.
      </div>
      <div className="mt-4 text-center text-sm font-medium text-[#7C6670]">
        Already registered?{" "}
        <Link href="/auth/login" className="font-semibold text-[#E0356F]">
          Sign in
        </Link>
      </div>
    </form>
  );
}
