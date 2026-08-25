"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function SignOutButton() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);

  return (
    <button
      onClick={() => {
        logout();
        router.push("/");
      }}
      className="mt-4 block w-full rounded-[11px] px-3.5 py-3 text-left text-[14.5px] font-semibold text-[#B0868F] hover:text-[#E0356F]"
    >
      Sign out
    </button>
  );
}
