"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateProfileApi } from "@/api/auth";
import type { ApiAxiosError, ApiValidationErrors } from "@/interface/common";
import type { UpdateProfilePayload } from "@/interface/user";
import { useAuthStore } from "@/store/auth-store";

const AUTH_QUERY_KEY = ["auth", "me"];

function getErrorMessage(error: unknown, fallback: string): string {
  const axiosError = error as ApiAxiosError;
  const errors = axiosError.response?.data?.errors as ApiValidationErrors | undefined;

  if (errors) {
    const firstMessage = Object.values(errors)
      .flat()
      .find((message) => typeof message === "string");
    if (firstMessage) return firstMessage;
  }

  return axiosError.response?.data?.message ?? (error instanceof Error ? error.message : fallback);
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => updateProfileApi(payload),
    onSuccess: (user) => {
      setUser(user);
      queryClient.setQueryData(AUTH_QUERY_KEY, user);
      toast.success("Profile updated successfully.");
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not update profile."));
    },
  });
}
