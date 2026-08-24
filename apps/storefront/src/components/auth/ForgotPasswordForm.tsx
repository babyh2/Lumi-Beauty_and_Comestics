"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

export default function ForgotPasswordForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
        router.push(`/auth/verify-otp?email=${encodeURIComponent(email)}`);
      }}
      className="flex flex-col gap-[18px]"
    >
      <Input id="email" name="email" label="Email" type="email" defaultValue="john@mail.com" required />
      <Button type="submit" variant="primary" fullWidth>
        Send code
      </Button>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        <Link href="/auth/login" className="font-semibold text-[#E0356F]">
          Back to sign in
        </Link>
      </div>
    </form>
  );
}
