import RegisterForm from "@/components/auth/RegisterForm";
import PageBack from "@/components/layout/PageBack";

export default function RegisterPage() {
  return (
    <div>
      <div className="mb-3">
        <PageBack href="/auth/login" label="Back to sign in" variant="icon" />
      </div>
      <h1 className="mb-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#1A1013]">Create your account</h1>
      <p className="mb-[26px] text-[15px] text-[#7C6670]">We will email you a verification link.</p>
      <RegisterForm />
    </div>
  );
}
