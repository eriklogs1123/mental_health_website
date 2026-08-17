"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUserApi } from "@/api/auth";
import { useAuthStore } from "@/store/auth-store";

export function useProfile() {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const token = useAuthStore((state) => state.token);

  const query = useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentUserApi,
    enabled: Boolean(token),
  });

  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  return {
    user: query.data ?? user,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
