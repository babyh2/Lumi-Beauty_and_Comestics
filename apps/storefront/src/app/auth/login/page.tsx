import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <h1 className="mb-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#1A1013]">Welcome back</h1>
      <p className="mb-[30px] text-[15px] text-[#7C6670]">Sign in to track orders and write reviews.</p>
      <LoginForm />
    </div>
  );
}
