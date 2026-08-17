import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getCurrentUserApi } from "@/api/auth";
import type { AppUser } from "@/interface/user";

interface AuthState {
  user: AppUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: AppUser, token: string) => void;
  logout: () => void;
  setUser: (user: AppUser | null) => void;
  setLoading: (loading: boolean) => void;
  refetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      login: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        }),
      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        }),
      setUser: (user) => set({ user }),
      setLoading: (isLoading) => set({ isLoading }),
      refetchUser: async () => {
        if (!get().token) return;

        set({ isLoading: true });
        try {
          const user = await getCurrentUserApi();
          set({ user, isAuthenticated: true });
        } catch {
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "mh-auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
