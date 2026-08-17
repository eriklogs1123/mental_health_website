"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { loginApi, logoutApi, registerApi } from "@/api/auth";
import { deleteAuthCookie, setAuthCookie } from "@/actions/auth-actions";
import type { LoginCredentials, RegisterPayload } from "@/interface/auth";
import type { ApiAxiosError, ApiValidationErrors } from "@/interface/common";
import { getRedirectRouteByRole } from "@/lib/auth-routes";
import { useAuthStore } from "@/store/auth-store";

const AUTH_QUERY_KEY = ["auth", "me"];

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginApi(credentials),
    onSuccess: async (data) => {
      login(data.user, data.token);
      await setAuthCookie(data.token, data.user.role);
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user);
      toast.success("Logged in successfully");
      router.replace(getRedirectRouteByRole(data.user.role));
    },
    onError: (error: unknown) => {
      const axiosError = error as ApiAxiosError;
      const status = axiosError.response?.status;
      const data = axiosError.response?.data;
      const errors = data?.errors as ApiValidationErrors | undefined;

      if (status === 422 && errors) {
        const firstMessage = Object.values(errors)
          .flat()
          .find((message) => typeof message === "string");
        toast.error(firstMessage ?? "Validation failed.");
        return;
      }

      toast.error(
        data?.message ??
          (error instanceof Error ? error.message : "Unable to sign in."),
      );
    },
  });
}

export function useRegisterMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: (payload: RegisterPayload) => registerApi(payload),
    onSuccess: async (data) => {
      login(data.user, data.token);
      await setAuthCookie(data.token, data.user.role);
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user);
      toast.success("Account created successfully");
      router.replace(getRedirectRouteByRole(data.user.role));
    },
    onError: (error: unknown) => {
      const axiosError = error as ApiAxiosError;
      const status = axiosError.response?.status;
      const data = axiosError.response?.data;
      const errors = data?.errors as ApiValidationErrors | undefined;

      if (status === 422 && errors) {
        const firstMessage = Object.values(errors)
          .flat()
          .find((message) => typeof message === "string");
        toast.error(firstMessage ?? "Validation failed.");
        return;
      }

      toast.error(
        data?.message ??
          (error instanceof Error ? error.message : "Unable to create account."),
      );
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: () => logoutApi(),
    onSettled: async () => {
      logout();
      await deleteAuthCookie();
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEY });
      router.replace("/login");
    },
    onSuccess: () => {
      toast.success("Logged out successfully");
    },
  });
}
