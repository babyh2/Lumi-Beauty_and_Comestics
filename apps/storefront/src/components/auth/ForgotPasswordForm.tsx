"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { apiClient } from "@lumi/shared";

export default function ForgotPasswordForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    setError(null);
    setMessage(null);
    setIsSubmitting(true);

    try {
      const response = await apiClient.auth.forgotPassword(email);
      setMessage(response.message);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to request a password reset");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={(event) => void handleSubmit(event)} className="flex flex-col gap-[18px]">
      <Input id="email" name="email" label="Email" type="email" autoComplete="email" required />
      {message ? <p className="text-sm text-[#3F8A63]">{message}</p> : null}
      {error ? <p className="text-sm text-[#B81C54]">{error}</p> : null}
      <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send reset link"}
      </Button>
      <div className="text-center text-sm font-medium text-[#7C6670]">
        <Link href="/auth/login" className="font-semibold text-[#E0356F]">Back to sign in</Link>
      </div>
    </form>
  );
}
