import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import PageBack from "@/components/layout/PageBack";

export default function ForgotPasswordPage() {
  return (
    <div>
      <div className="mb-3">
        <PageBack href="/auth/login" label="Back to sign in" variant="icon" />
      </div>
      <h1 className="mb-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#1A1013]">
        Forgot your password?
      </h1>
      <p className="mb-[30px] text-[15px] text-[#7C6670]">
        Enter the email on your account and we will send you a 6-digit code to reset it.
      </p>
      <ForgotPasswordForm />
    </div>
  );
}
