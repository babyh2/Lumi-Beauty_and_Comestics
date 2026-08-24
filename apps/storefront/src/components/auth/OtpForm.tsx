"use client";

import Link from "next/link";
import Button from "@/components/common/Button";

export default function OtpForm({ email }: { email: string }) {
  return (
    <div className="flex flex-col gap-[18px]">
      <p className="text-sm leading-6 text-[#7C6670]">
        Password recovery is completed from the secure link sent to {email}. It does not sign you into an account automatically.
      </p>
      <Button href="/auth/login" variant="primary" fullWidth>
        Back to sign in
      </Button>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        Need another link?{" "}
        <Link href="/auth/forgot-password" className="font-semibold text-[#E0356F]">Request a password reset</Link>
      </div>
    </div>
  );
}
