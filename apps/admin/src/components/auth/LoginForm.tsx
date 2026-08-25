"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input, findUser } from "@lumi/shared";
import { useAuthStore } from "@/store/authStore";

export default function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("admin@lumi.beauty");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const user = findUser(email, password);
        if (!user) {
          setError("Invalid email or password.");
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
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#4A343C]">
          <input type="checkbox" defaultChecked className="m-0 h-4 w-4 accent-[#E0356F]" />
          Remember me
        </label>
        <Link href="/auth/forgot-password" className="text-sm font-semibold text-[#E0356F]">
          Forgot password?
        </Link>
      </div>
      {error ? <div className="text-[13.5px] font-semibold text-[#DC2626]">{error}</div> : null}
      <Button type="submit" variant="primary" fullWidth>
        Sign in
      </Button>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        No account yet?{" "}
        <Link href="/auth/register" className="font-semibold text-[#E0356F]">
          Create one
        </Link>
      </div>
      <div className="text-center text-[12px] font-medium text-[#8C7178]">
        Demo admin account: admin@lumi.beauty / admin123
      </div>
    </form>
  );
}
