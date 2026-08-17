import { create } from "zustand";
import { Customer } from "@/types/user";

interface AuthStore {
  customer: Customer | null;
  isAuthenticated: boolean;
  setCustomer: (customer: Customer | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  customer: null,
  isAuthenticated: false,

  setCustomer: (customer) => {
    set({
      customer,
      isAuthenticated: !!customer,
    });
  },

  logout: () => {
    set({
      customer: null,
      isAuthenticated: false,
    });
  },
}));
