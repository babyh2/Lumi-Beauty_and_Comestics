"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { showToast } from "@/components/common/Toast";

export function useRequireAuth() {
  const router = useRouter();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  return (onAuthorized: () => void) => {
    if (isLoggedIn) {
      onAuthorized();
      return;
    }
    showToast("You need to sign in first — taking you there…");
    setTimeout(() => router.push("/auth/login"), 1600);
  };
}
