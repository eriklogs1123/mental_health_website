"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import type { ChatMessage } from "@/interface/ai-chat";
import { fadeUp } from "@/components/motion/Motion";
import { cn } from "@/lib/utils";
import { AiAssistantAvatar } from "./AiAssistantAvatar";

type AiMessageBubbleProps = {
  message: ChatMessage;
  compact?: boolean;
};

export function AiMessageBubble({ message, compact = false }: AiMessageBubbleProps) {
  const isUser = message.sender_role === "user";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      {isUser ? (
        <span className="ai-user-avatar flex size-8 shrink-0 items-center justify-center rounded-full">
          <User className="size-4" />
        </span>
      ) : (
        <AiAssistantAvatar size="sm" />
      )}
      <div
        className={cn(
          "max-w-[85%] text-sm leading-relaxed",
          compact ? "text-[13px]" : "",
          isUser ? "ai-bubble-user" : "ai-bubble-assistant",
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </motion.div>
  );
}

export function AiTypingIndicator({ compact = false }: { compact?: boolean }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="flex gap-3"
    >
      <AiAssistantAvatar size="sm" pulse />
      <div className={cn("ai-bubble-assistant flex items-center gap-1.5", compact && "py-2.5")}>
        <span className="ai-typing-dot" />
        <span className="ai-typing-dot [animation-delay:0.15s]" />
        <span className="ai-typing-dot [animation-delay:0.3s]" />
      </div>
    </motion.div>
  );
}
