import OtpForm from "@/components/auth/OtpForm";

export default function VerifyOtpPage({
  searchParams,
}: {
  searchParams: { email?: string };
}) {
  const email = searchParams.email ?? "admin@lumi.beauty";

  return (
    <div>
      <h1 className="mb-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#1A1013]">
        Enter verification code
      </h1>
      <p className="mb-[30px] text-[15px] leading-[1.6] text-[#7C6670]">
        We sent a 6-digit code to <strong className="text-[#1A1013]">{email}</strong>. It expires in 10
        minutes.
      </p>
      <OtpForm email={email} />
    </div>
  );
}
