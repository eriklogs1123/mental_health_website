"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Expand,
  Loader2,
  SendHorizonal,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ChatMessage } from "@/interface/ai-chat";
import type { CrisisAlert } from "@/interface/crisis";
import {
  useCreateAiChatSessionMutation,
  useEndAiChatSessionMutation,
  useSendAiChatMessageMutation,
} from "@/hooks/useAiChatMutations";
import { useAuthStore } from "@/store/auth-store";
import { useAiChatSessionDetail } from "@/app/(portal)/dashboard/ai-companion/_hooks/useAiChatSessionDetail";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AiAssistantAvatar } from "./AiAssistantAvatar";
import { AiMessageBubble, AiTypingIndicator } from "./AiMessageBubble";

const STARTER_KEYS = [
  "portal.aiCompanion.starters.anxious",
  "portal.aiCompanion.starters.sleep",
  "portal.aiCompanion.starters.overwhelmed",
] as const;

export function AiAssistantPopup() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const isPatient = user?.role === "patient";
  const isOnAiPage = pathname.startsWith("/dashboard/ai-companion");

  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [pendingMessages, setPendingMessages] = useState<ChatMessage[]>([]);
  const [crisisAlert, setCrisisAlert] = useState<CrisisAlert | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: session, isLoading: isLoadingSession } = useAiChatSessionDetail(sessionId);
  const createSession = useCreateAiChatSessionMutation();
  const sendMessage = useSendAiChatMessageMutation();
  const endSession = useEndAiChatSessionMutation();

  const messages = session?.messages ?? [];
  const allMessages = [...messages, ...pendingMessages];
  const isActive = session?.status === "active";

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [allMessages.length, sendMessage.isPending, open]);

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const handleSend = useCallback(
    async (message: string) => {
      let activeId = sessionId;

      if (!activeId) {
        const created = await createSession.mutateAsync({});
        activeId = created.id;
        setSessionId(activeId);
      }

      const optimistic: ChatMessage = {
        id: Date.now(),
        ai_chat_session_id: activeId,
        sender_role: "user",
        content: message,
        created_at: new Date().toISOString(),
      };

      setPendingMessages((current) => [...current, optimistic]);

      try {
        const result = await sendMessage.mutateAsync({ sessionId: activeId, message });
        setPendingMessages([]);
        if (result.crisis_alert) {
          setCrisisAlert(result.crisis_alert);
        }
      } catch {
        setPendingMessages((current) =>
          current.filter((item) => item.id !== optimistic.id),
        );
      }
    },
    [sessionId, createSession, sendMessage],
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    void handleSend(trimmed);
    setDraft("");
  };

  if (!isPatient || isOnAiPage) return null;

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className={cn(
          "ai-fab group fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-full pr-5 pl-1.5 shadow-2xl transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] sm:right-6 sm:bottom-6",
          open && "pointer-events-none scale-90 opacity-0",
        )}
        aria-label={t("portal.aiCompanion.popupOpen")}
      >
        <AiAssistantAvatar size="lg" pulse />
        <span className="hidden text-sm font-semibold text-white sm:inline">
          {t("portal.aiCompanion.popupLabel")}
        </span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-3 sm:items-end sm:p-5">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={handleClose}
            aria-label={t("portal.aiCompanion.popupClose")}
          />

          <div
            className="ai-popup-panel relative flex w-full max-w-[420px] flex-col overflow-hidden sm:max-h-[min(640px,85vh)]"
            role="dialog"
            aria-modal="true"
            aria-label={t("portal.aiCompanion.popupTitle")}
          >
            <header className="ai-popup-header flex items-center gap-3 px-4 py-3.5">
              <AiAssistantAvatar size="md" pulse />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {t("portal.aiCompanion.popupTitle")}
                </p>
                <p className="text-xs text-violet-200/80">
                  {t("portal.aiCompanion.popupSubtitle")}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/dashboard/ai-companion">
                    <Expand className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                  onClick={handleClose}
                >
                  <X className="size-4" />
                </Button>
              </div>
            </header>

            {crisisAlert ? (
              <div className="border-b border-amber-400/30 bg-amber-500/15 px-4 py-2.5">
                <div className="flex items-start gap-2 text-xs text-amber-100">
                  <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                  <p>{t("portal.aiCompanion.crisisDetected")}</p>
                </div>
              </div>
            ) : null}

            <div
              ref={scrollRef}
              className="ai-popup-messages min-h-[280px] flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {isLoadingSession && sessionId ? (
                <div className="flex h-full items-center justify-center gap-2 text-sm text-violet-200/70">
                  <Loader2 className="size-4 animate-spin" />
                  {t("portal.aiCompanion.loadingChat")}
                </div>
              ) : allMessages.length === 0 ? (
                <div className="space-y-3 py-2">
                  <p className="text-center text-sm leading-relaxed text-violet-100/90">
                    {t("portal.aiCompanion.popupWelcome")}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {STARTER_KEYS.map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => void handleSend(t(key))}
                        disabled={createSession.isPending || sendMessage.isPending}
                        className="ai-starter-chip text-xs"
                      >
                        {t(key)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                allMessages.map((message) => (
                  <AiMessageBubble key={message.id} message={message} compact />
                ))
              )}

              {sendMessage.isPending ? <AiTypingIndicator compact /> : null}
            </div>

            <form onSubmit={handleSubmit} className="ai-popup-input border-t border-white/10 p-3">
              <div className="flex items-end gap-2">
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      handleSubmit(event);
                    }
                  }}
                  rows={1}
                  placeholder={t("portal.aiCompanion.inputPlaceholder")}
                  className="ai-popup-textarea max-h-24 min-h-10 flex-1 resize-none"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!draft.trim() || sendMessage.isPending}
                  className="ai-send-btn size-10 shrink-0 rounded-full"
                >
                  {sendMessage.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <SendHorizonal className="size-4" />
                  )}
                </Button>
              </div>
              {session && isActive ? (
                <button
                  type="button"
                  onClick={() => sessionId && endSession.mutate(sessionId)}
                  disabled={endSession.isPending}
                  className="mt-2 w-full text-center text-[10px] text-violet-300/60 transition-colors hover:text-violet-200"
                >
                  {t("portal.aiCompanion.endChat")}
                </button>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
