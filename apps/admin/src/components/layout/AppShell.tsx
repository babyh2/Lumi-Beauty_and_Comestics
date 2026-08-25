"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import { useAuthStore } from "@/store/authStore";
import { useHydrated } from "@/hooks/useHydrated";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useHydrated();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const role = useAuthStore((s) => s.role);
  const isAuthRoute = pathname.startsWith("/auth");
  const isAdmin = isLoggedIn && role === "admin";

  useEffect(() => {
    if (!hydrated) return;
    if (!isAdmin && !isAuthRoute) router.replace("/auth/login");
    if (isAdmin && isAuthRoute) router.replace("/");
  }, [hydrated, isAdmin, isAuthRoute, router]);

  if (isAuthRoute) {
    // Auth pages render full-bleed, without the admin sidebar chrome.
    return <>{children}</>;
  }

  if (!hydrated || !isAdmin) {
    // Waiting on the persisted session, or about to redirect — render nothing
    // rather than flashing protected admin content.
    return null;
  }

  return (
    <div className="grid min-h-screen grid-cols-[252px_1fr] bg-[#FDF9FA]">
      <Sidebar />
      <main className="min-w-0">{children}</main>
    </div>
  );
}
