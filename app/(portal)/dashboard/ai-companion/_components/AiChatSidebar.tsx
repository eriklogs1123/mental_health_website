"use client";

import { Headphones, Loader2, MessageSquarePlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { MotionListItem } from "@/components/motion/Motion";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import type { AiChatSession } from "@/interface/ai-chat";
import { formatRelativeSessionDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface AiChatSidebarProps {
  sessions: AiChatSession[];
  activeSessionId: number | null;
  isLoading: boolean;
  isCreating: boolean;
  hasMore?: boolean;
  isFetchingMore?: boolean;
  onLoadMore?: () => void;
  total?: number;
  onSelect: (sessionId: number) => void;
  onNewChat: () => void;
}

function sessionStatusClass(status: AiChatSession["status"]): string {
  switch (status) {
    case "active":
      return "bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/30";
    case "escalated":
      return "bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/30";
    default:
      return "bg-white/10 text-violet-200/60 ring-1 ring-white/10";
  }
}

export function AiChatSidebar({
  sessions,
  activeSessionId,
  isLoading,
  isCreating,
  hasMore = false,
  isFetchingMore = false,
  onLoadMore,
  total,
  onSelect,
  onNewChat,
}: AiChatSidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className="ai-sidebar flex h-full min-h-0 flex-col border-b border-white/10 lg:border-r lg:border-b-0">
      <div className="border-b border-white/10 p-4">
        <div className="mb-4 flex items-center gap-2.5 px-1">
          <span className="flex size-8 items-center justify-center rounded-lg bg-violet-500/20 ring-1 ring-violet-400/30">
            <Headphones className="size-4 text-violet-300" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">{t("portal.aiCompanion.popupTitle")}</p>
            <p className="text-[10px] text-violet-300/60">{t("portal.aiCompanion.popupSubtitle")}</p>
          </div>
        </div>
        <Button
          className="ai-new-chat-btn w-full rounded-xl"
          onClick={onNewChat}
          disabled={isCreating}
        >
          {isCreating ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <MessageSquarePlus className="mr-2 size-4" />
          )}
          {t("portal.aiCompanion.newChat")}
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-violet-200/60">
            <Loader2 className="size-4 animate-spin" />
            {t("portal.aiCompanion.loadingHistory")}
          </div>
        ) : sessions.length === 0 ? (
          <div className="px-2 py-8 text-center text-sm leading-relaxed text-violet-200/60">
            <Headphones className="mx-auto mb-3 size-8 text-violet-400/50" />
            <p>{t("portal.aiCompanion.emptyHistory")}</p>
          </div>
        ) : (
          <ul className="space-y-1.5">
            {sessions.map((session) => {
              const isActive = session.id === activeSessionId;

              return (
                <MotionListItem key={session.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(session.id)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-3 text-left transition-all duration-200",
                      isActive
                        ? "ai-sidebar-item-active"
                        : "border-transparent hover:border-white/10 hover:bg-white/5",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-sm font-medium leading-snug text-violet-50">
                        {session.title || t("portal.aiCompanion.untitled")}
                      </p>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize",
                          sessionStatusClass(session.status),
                        )}
                      >
                        {session.status}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-violet-300/50">
                      <span>{formatRelativeSessionDate(session.updated_at ?? session.created_at)}</span>
                      <span>
                        {session.message_count ?? 0} {t("portal.aiCompanion.messages")}
                      </span>
                    </div>
                  </button>
                </MotionListItem>
              );
            })}
          </ul>
        )}

        {onLoadMore ? (
          <InfiniteScrollFooter
            hasMore={hasMore}
            isLoadingMore={isFetchingMore}
            isInitialLoading={isLoading}
            onLoadMore={onLoadMore}
            total={total}
            className="text-violet-300/50"
          />
        ) : null}
      </div>
    </aside>
  );
}
