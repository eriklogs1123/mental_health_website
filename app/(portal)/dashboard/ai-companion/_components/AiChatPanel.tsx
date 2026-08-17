"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Loader2,
  SendHorizonal,
  Square,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import type { AiChatSession, ChatMessage } from "@/interface/ai-chat";
import type { CrisisAlert } from "@/interface/crisis";
import { Button } from "@/components/ui/button";
import { AiAssistantAvatar } from "@/components/portal/ai/AiAssistantAvatar";
import { AiMessageBubble, AiTypingIndicator } from "@/components/portal/ai/AiMessageBubble";

interface AiChatPanelProps {
  session: AiChatSession | null;
  isLoadingSession: boolean;
  isSending: boolean;
  isEnding: boolean;
  pendingMessages: ChatMessage[];
  crisisAlert: CrisisAlert | null;
  onSend: (message: string) => void;
  onEndSession: () => void;
}

const STARTER_PROMPT_KEYS = [
  "portal.aiCompanion.starters.anxious",
  "portal.aiCompanion.starters.sleep",
  "portal.aiCompanion.starters.overwhelmed",
] as const;

export function AiChatPanel({
  session,
  isLoadingSession,
  isSending,
  isEnding,
  pendingMessages,
  crisisAlert,
  onSend,
  onEndSession,
}: AiChatPanelProps) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const messages = session?.messages ?? [];
  const allMessages = [...messages, ...pendingMessages];
  const isActive = session?.status === "active";
  const canSend = Boolean(session && isActive && !isSending);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [allMessages.length, isSending]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !canSend) return;
    onSend(trimmed);
    setDraft("");
    textareaRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  if (!session && !isLoadingSession) {
    return (
      <div className="ai-welcome flex h-full min-h-[420px] flex-col items-center justify-center px-6 py-12 text-center">
        <AiAssistantAvatar size="xl" pulse className="mb-6" />
        <h2 className="ai-gradient-text text-2xl font-bold tracking-tight">
          {t("portal.aiCompanion.welcomeTitle")}
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-violet-200/80">
          {t("portal.aiCompanion.welcomeDescription")}
        </p>
        <p className="mt-6 text-xs font-medium tracking-widest text-violet-300/50 uppercase">
          {t("portal.aiCompanion.popupSubtitle")}
        </p>
      </div>
    );
  }

  if (isLoadingSession) {
    return (
      <div className="ai-welcome flex h-full min-h-[420px] items-center justify-center gap-2 text-sm text-violet-200/70">
        <Loader2 className="size-4 animate-spin" />
        {t("portal.aiCompanion.loadingChat")}
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="ai-chat-header flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <AiAssistantAvatar size="sm" pulse={isSending} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {session?.title || t("portal.aiCompanion.untitled")}
            </p>
            <p className="text-xs capitalize text-violet-200/70">
              {session?.status}
              {session?.crisis_flagged ? ` · ${t("portal.aiCompanion.crisisFlagged")}` : ""}
            </p>
          </div>
        </div>
        {isActive ? (
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full border border-white/10 text-violet-100 hover:bg-white/10 hover:text-white"
            onClick={onEndSession}
            disabled={isEnding}
          >
            {isEnding ? (
              <Loader2 className="mr-2 size-3.5 animate-spin" />
            ) : (
              <Square className="mr-2 size-3.5" />
            )}
            {t("portal.aiCompanion.endChat")}
          </Button>
        ) : null}
      </div>

      {crisisAlert ? (
        <div className="border-b border-amber-400/30 bg-gradient-to-r from-amber-500/20 to-orange-500/10 px-4 py-3 sm:px-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-300" />
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium text-amber-100">
                {t("portal.aiCompanion.crisisDetected")}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/70">
                {t("portal.aiCompanion.crisisDescription")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" className="rounded-full bg-amber-500 text-white hover:bg-amber-400" asChild>
                  <Link href="/dashboard/crisis">{t("portal.aiCompanion.crisisHelp")}</Link>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full border-amber-300/40 text-amber-100 hover:bg-amber-500/20"
                  asChild
                >
                  <Link href="/dashboard/appointments/book">
                    {t("portal.aiCompanion.bookTherapist")}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div
        ref={scrollRef}
        className="ai-chat-messages min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
      >
        {allMessages.length === 0 ? (
          <div className="space-y-4">
            <div className="ai-glass-card p-5">
              <p className="text-sm leading-relaxed text-violet-100/90">
                {t("portal.aiCompanion.emptyChat")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPT_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  disabled={!canSend}
                  onClick={() => onSend(t(key))}
                  className="ai-starter-chip disabled:opacity-50"
                >
                  {t(key)}
                </button>
              ))}
            </div>
          </div>
        ) : (
          allMessages.map((message) => (
            <AiMessageBubble key={message.id} message={message} />
          ))
        )}

        {isSending ? <AiTypingIndicator /> : null}
      </div>

      <form onSubmit={handleSubmit} className="ai-chat-input border-t border-white/10 p-4 sm:p-5">
        {!isActive ? (
          <p className="mb-3 text-center text-xs text-violet-300/60">
            {t("portal.aiCompanion.sessionEnded")}
          </p>
        ) : null}
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={!canSend}
            placeholder={t("portal.aiCompanion.inputPlaceholder")}
            className="ai-chat-textarea max-h-32 min-h-11 flex-1 resize-none disabled:cursor-not-allowed disabled:opacity-60"
          />
          <Button
            type="submit"
            size="icon"
            className="ai-send-btn size-11 shrink-0 rounded-full"
            disabled={!canSend || !draft.trim()}
          >
            {isSending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <SendHorizonal className="size-4" />
            )}
          </Button>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-violet-300/50">
          {t("portal.aiCompanion.disclaimer")}
        </p>
      </form>
    </div>
  );
}
