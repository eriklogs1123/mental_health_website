"use client";

import { useCallback, useEffect, useState } from "react";
import { History } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PortalPageHeader } from "@/components/portal/PortalPageHeader";
import { AiAssistantAvatar } from "@/components/portal/ai/AiAssistantAvatar";
import { Button } from "@/components/ui/button";
import type { ChatMessage } from "@/interface/ai-chat";
import type { CrisisAlert } from "@/interface/crisis";
import {
  useCreateAiChatSessionMutation,
  useEndAiChatSessionMutation,
  useSendAiChatMessageMutation,
} from "@/hooks/useAiChatMutations";
import { useAuthStore } from "@/store/auth-store";
import { useAiChatSessionDetail } from "../_hooks/useAiChatSessionDetail";
import { useAiChatSessions } from "../_hooks/useAiChatSessions";
import { AiChatPanel } from "./AiChatPanel";
import { AiChatSidebar } from "./AiChatSidebar";

export function AiCompanionPageClient() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const isPatient = user?.role === "patient";

  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [showHistoryMobile, setShowHistoryMobile] = useState(false);
  const [pendingMessages, setPendingMessages] = useState<ChatMessage[]>([]);
  const [crisisAlert, setCrisisAlert] = useState<CrisisAlert | null>(null);

  const { sessions, isLoading: isLoadingSessions, hasMore, isFetchingMore, fetchNextPage, meta } =
    useAiChatSessions();
  const { data: activeSession, isLoading: isLoadingSession } =
    useAiChatSessionDetail(activeSessionId);

  const createSession = useCreateAiChatSessionMutation();
  const sendMessage = useSendAiChatMessageMutation();
  const endSession = useEndAiChatSessionMutation();

  useEffect(() => {
    setPendingMessages([]);
    setCrisisAlert(null);
  }, [activeSessionId]);

  useEffect(() => {
    if (activeSession?.crisis_flagged) {
      setCrisisAlert((current) => current ?? { id: 0, severity: "high" });
    }
  }, [activeSession?.crisis_flagged]);

  const handleNewChat = useCallback(async () => {
    const session = await createSession.mutateAsync({});
    setActiveSessionId(session.id);
    setShowHistoryMobile(false);
  }, [createSession]);

  const handleSend = useCallback(
    async (message: string) => {
      let sessionId = activeSessionId;

      if (!sessionId) {
        const session = await createSession.mutateAsync({});
        sessionId = session.id;
        setActiveSessionId(sessionId);
        setShowHistoryMobile(false);
      }

      const optimisticUserMessage: ChatMessage = {
        id: Date.now(),
        ai_chat_session_id: sessionId,
        sender_role: "user",
        content: message,
        created_at: new Date().toISOString(),
      };

      setPendingMessages((current) => [...current, optimisticUserMessage]);

      try {
        const result = await sendMessage.mutateAsync({ sessionId, message });
        setPendingMessages([]);
        if (result.crisis_alert) {
          setCrisisAlert(result.crisis_alert);
        }
      } catch {
        setPendingMessages((current) =>
          current.filter((item) => item.id !== optimisticUserMessage.id),
        );
      }
    },
    [activeSessionId, createSession, sendMessage],
  );

  const handleEndSession = useCallback(async () => {
    if (!activeSessionId) return;
    await endSession.mutateAsync(activeSessionId);
  }, [activeSessionId, endSession]);

  if (!isPatient) {
    return (
      <div className="app-container portal-page max-w-3xl">
        <PortalPageHeader
          eyebrow={t("portal.nav.aiCompanion")}
          title={t("portal.aiCompanion.title")}
          subtitle={t("portal.aiCompanion.subtitle")}
        />
        <div className="ai-glass-card flex flex-col items-center p-10 text-center">
          <AiAssistantAvatar size="lg" className="mb-4" />
          <p className="text-sm leading-relaxed text-violet-200/80">
            {t("portal.aiCompanion.patientOnly")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container portal-page">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <AiAssistantAvatar size="lg" pulse />
          <PortalPageHeader
            eyebrow={t("portal.nav.aiCompanion")}
            title={t("portal.aiCompanion.title")}
            subtitle={t("portal.aiCompanion.subtitle")}
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="lg:hidden"
          onClick={() => setShowHistoryMobile((value) => !value)}
        >
          <History className="mr-2 size-4" />
          {showHistoryMobile
            ? t("portal.aiCompanion.hideHistory")
            : t("portal.aiCompanion.showHistory")}
        </Button>
      </div>

      <div className="ai-shell overflow-hidden rounded-2xl">
        <div className="grid min-h-[min(72vh,720px)] lg:grid-cols-[300px_minmax(0,1fr)]">
          <div className={showHistoryMobile ? "block" : "hidden lg:block"}>
            <AiChatSidebar
              sessions={sessions}
              activeSessionId={activeSessionId}
              isLoading={isLoadingSessions}
              isCreating={createSession.isPending}
              hasMore={hasMore}
              isFetchingMore={isFetchingMore}
              onLoadMore={fetchNextPage}
              total={meta?.total}
              onSelect={(sessionId) => {
                setActiveSessionId(sessionId);
                setShowHistoryMobile(false);
              }}
              onNewChat={() => {
                void handleNewChat();
              }}
            />
          </div>

          <AiChatPanel
            session={activeSession ?? null}
            isLoadingSession={Boolean(activeSessionId) && isLoadingSession}
            isSending={sendMessage.isPending}
            isEnding={endSession.isPending}
            pendingMessages={pendingMessages}
            crisisAlert={crisisAlert}
            onSend={(message) => {
              void handleSend(message);
            }}
            onEndSession={() => {
              void handleEndSession();
            }}
          />
        </div>
      </div>
    </div>
  );
}
