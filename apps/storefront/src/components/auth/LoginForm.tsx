"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { useAuthStore } from "@/store/authStore";

export default function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        login();
        router.push("/account");
      }}
      className="flex flex-col gap-[18px]"
    >
      <Input label="Email" type="email" defaultValue="john@mail.com" />
      <Input label="Password" type="password" defaultValue="password" />
      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#4A343C]">
          <input type="checkbox" defaultChecked className="m-0 h-4 w-4 accent-[#E0356F]" />
          Remember me
        </label>
        <Link href="/auth/forgot-password" className="text-sm font-semibold text-[#E0356F]">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" variant="primary" fullWidth>
        Sign in
      </Button>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        No account yet?{" "}
        <Link href="/auth/register" className="font-semibold text-[#E0356F]">
          Create one
        </Link>
      </div>
    </form>
  );
}
