"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiClient } from "@lumi/shared";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

type VerificationState = "idle" | "verifying" | "verified" | "invalid";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const attemptedToken = useRef<string | null>(null);
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [verificationState, setVerificationState] = useState<VerificationState>(
    token ? "verifying" : "idle"
  );
  const [message, setMessage] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (!token || attemptedToken.current === token) return;

    attemptedToken.current = token;
    setVerificationState("verifying");
    setMessage(null);

    apiClient.auth
      .verifyEmail(token)
      .then((response) => {
        setVerificationState("verified");
        setMessage(response.message);
      })
      .catch((error) => {
        setVerificationState("invalid");
        setMessage(
          error instanceof Error
            ? error.message
            : "This verification link is invalid or has expired."
        );
      });
  }, [token]);

  const handleResend = async () => {
    if (!email) {
      setMessage("Enter the email address used to create your account.");
      return;
    }

    setIsResending(true);
    setMessage(null);

    try {
      const response = await apiClient.auth.resendVerification(email);
      setMessage(response.message);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to resend the verification email. Please try again."
      );
    } finally {
      setIsResending(false);
    }
  };

  const isVerified = verificationState === "verified";
  const isVerifying = verificationState === "verifying";

  return (
    <div className="py-6 text-center">
      <div className="mx-auto mb-[22px] grid h-[62px] w-[62px] place-items-center rounded-full bg-[#FBEAEE] text-[26px] font-bold text-[#E0356F]">
        @
      </div>
      <h1 className="mb-3 text-[26px] font-extrabold text-[#1A1013]">
        {isVerified ? "Email verified" : "Check your email"}
      </h1>
      <p className="mb-5 text-[15px] leading-[1.65] text-[#7C6670]">
        {isVerifying
          ? "Verifying your email address..."
          : isVerified
            ? "Your email address has been verified. You can now sign in."
            : email
              ? <>We sent a verification link to <strong className="text-[#1A1013]">{email}</strong>. The link expires in 24 hours.</>
              : "Open the verification link from your email. If it has expired, request a new one below."}
      </p>
      {message ? (
        <p className={`mb-5 text-sm ${isVerified ? "text-[#26724A]" : "text-[#B81C54]"}`}>
          {message}
        </p>
      ) : null}
      {isVerified ? (
        <Button href="/auth/login" variant="primary">
          Back to sign in
        </Button>
      ) : (
        <>
          <div className="mx-auto max-w-sm text-left">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
          </div>
          <Button
            type="button"
            variant="primary"
            className="mt-4"
            onClick={handleResend}
            disabled={isResending || isVerifying}
          >
            {isResending ? "Sending..." : "Resend verification"}
          </Button>
          <div className="mt-4 text-[13.5px] font-medium text-[#6B4F58]">
            <a href="/auth/login">Back to sign in</a>
          </div>
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="py-6 text-center">Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
