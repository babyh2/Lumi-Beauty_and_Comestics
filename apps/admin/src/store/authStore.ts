"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserRole } from "@lumi/shared";

interface AuthState {
  isLoggedIn: boolean;
  email: string | null;
  name: string | null;
  role: UserRole | null;
  login: (email: string, name: string, role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      email: null,
      name: null,
      role: null,
      login: (email, name, role) => set({ isLoggedIn: true, email, name, role }),
      logout: () => set({ isLoggedIn: false, email: null, name: null, role: null }),
    }),
    { name: "lumi-admin-auth" }
  )
);
