import ProfileForm from "@/components/account/ProfileForm";
import PasswordForm from "@/components/account/PasswordForm";

export default function ProfilePage() {
  return (
    <div>
      <h1 className="mb-4 text-[22px] font-extrabold tracking-[-0.02em] text-[#1A1013] sm:mb-6 sm:text-[30px]">
        Profile settings
      </h1>
      <div className="mb-4 sm:mb-[22px]">
        <ProfileForm />
      </div>
      <PasswordForm />
    </div>
  );
}
