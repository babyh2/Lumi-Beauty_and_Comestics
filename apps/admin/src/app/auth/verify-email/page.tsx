import { Button } from "@lumi/shared";

export default function VerifyEmailPage() {
  return (
    <div className="py-6 text-center">
      <div className="mx-auto mb-[22px] grid h-[62px] w-[62px] place-items-center rounded-full bg-[#FBEAEE] text-[26px] text-[#E0356F]">
        ✉
      </div>
      <h1 className="mb-3 text-[26px] font-extrabold text-[#1A1013]">Check your email</h1>
      <p className="mb-[26px] text-[15px] leading-[1.65] text-[#7C6670]">
        We sent a verification link to <strong className="text-[#1A1013]">your inbox</strong>. Once
        verified, an existing admin needs to grant your account access before you can sign in.
      </p>
      <Button href="/auth/login" variant="primary">
        Back to sign in
      </Button>
    </div>
  );
}
