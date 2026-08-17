"use client";

import { useQuery } from "@tanstack/react-query";
import { getAiChatSessionApi } from "@/api/ai-chat";
import { useAuthStore } from "@/store/auth-store";

export function useAiChatSessionDetail(sessionId: number | null) {
  const user = useAuthStore((state) => state.user);

  return useQuery({
    queryKey: ["ai-chat", "session", sessionId],
    queryFn: () => getAiChatSessionApi(sessionId!),
    enabled: Boolean(sessionId) && user?.role === "patient",
  });
}
