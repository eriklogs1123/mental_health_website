"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createAiChatSessionApi,
  endAiChatSessionApi,
  sendAiChatMessageApi,
} from "@/api/ai-chat";
import type { AiChatSession } from "@/interface/ai-chat";
import type { ApiAxiosError } from "@/interface/common";

const SESSIONS_KEY = ["ai-chat", "sessions"];
const sessionKey = (id: number) => ["ai-chat", "session", id];

function getErrorMessage(error: unknown, fallback: string): string {
  const axiosError = error as ApiAxiosError;
  return axiosError.response?.data?.message ?? (error instanceof Error ? error.message : fallback);
}

export function useCreateAiChatSessionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAiChatSessionApi,
    onSuccess: (session) => {
      void queryClient.invalidateQueries({ queryKey: SESSIONS_KEY });
      queryClient.setQueryData(sessionKey(session.id), session);
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not start a new conversation."));
    },
  });
}

export function useSendAiChatMessageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ sessionId, message }: { sessionId: number; message: string }) =>
      sendAiChatMessageApi(sessionId, message),
    onSuccess: (result, { sessionId }) => {
      queryClient.setQueryData<AiChatSession | undefined>(
        sessionKey(sessionId),
        (current) => {
          if (!current) return current;

          const existing = current.messages ?? [];
          const hasUserMessage = existing.some((item) => item.id === result.user_message.id);

          return {
            ...current,
            title:
              !current.title || current.title === "New conversation"
                ? result.user_message.content.slice(0, 80)
                : current.title,
            message_count: (current.message_count ?? 0) + 2,
            crisis_flagged: current.crisis_flagged || Boolean(result.crisis_alert),
            status: result.crisis_alert ? "escalated" : current.status,
            messages: hasUserMessage
              ? [...existing, result.assistant_message]
              : [...existing, result.user_message, result.assistant_message],
          };
        },
      );
      void queryClient.invalidateQueries({ queryKey: SESSIONS_KEY });
      void queryClient.invalidateQueries({ queryKey: sessionKey(sessionId) });

      if (result.crisis_alert) {
        toast.warning("We detected language that may indicate a crisis. Please reach out for support.");
      }
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not send your message."));
    },
  });
}

export function useEndAiChatSessionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sessionId: number) => endAiChatSessionApi(sessionId),
    onSuccess: (session) => {
      void queryClient.invalidateQueries({ queryKey: SESSIONS_KEY });
      queryClient.setQueryData(sessionKey(session.id), session);
      toast.success("Conversation ended.");
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not end this conversation."));
    },
  });
}
