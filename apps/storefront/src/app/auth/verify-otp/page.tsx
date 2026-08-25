import OtpForm from "@/components/auth/OtpForm";
import PageBack from "@/components/layout/PageBack";

export default function VerifyOtpPage({
  searchParams,
}: {
  searchParams: { email?: string };
}) {
  const email = searchParams.email;

  return (
    <div>
      <div className="mb-3">
        <PageBack href="/auth/forgot-password" label="Back" variant="icon" />
      </div>
      <h1 className="mb-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#1A1013]">Password recovery</h1>
      <p className="mb-[30px] text-[15px] leading-[1.6] text-[#7C6670]">
        {email ? <>Password recovery instructions were requested for <strong className="text-[#1A1013]">{email}</strong>.</> : "Request a password reset to continue."}
      </p>
      <OtpForm email={email ?? "your email address"} />
    </div>
  );
}
