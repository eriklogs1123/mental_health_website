"use client";

import { Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

type AiAssistantAvatarProps = {
  size?: "sm" | "md" | "lg" | "xl";
  pulse?: boolean;
  className?: string;
};

const sizeMap = {
  sm: { wrap: "size-9", icon: "size-4", ring: "inset-0" },
  md: { wrap: "size-11", icon: "size-5", ring: "inset-0" },
  lg: { wrap: "size-16", icon: "size-7", ring: "-inset-1" },
  xl: { wrap: "size-20", icon: "size-9", ring: "-inset-2" },
};

export function AiAssistantAvatar({
  size = "md",
  pulse = false,
  className,
}: AiAssistantAvatarProps) {
  const s = sizeMap[size];

  return (
    <span className={cn("relative inline-flex shrink-0", s.wrap, className)}>
      {pulse ? (
        <>
          <span className="ai-avatar-pulse absolute inset-0 rounded-full" aria-hidden />
          <span
            className="ai-avatar-pulse absolute inset-0 rounded-full [animation-delay:0.6s]"
            aria-hidden
          />
        </>
      ) : null}
      <span
        className={cn(
          "ai-avatar-core relative flex size-full items-center justify-center rounded-full shadow-lg",
        )}
      >
        <Headphones className={cn("text-white drop-shadow-sm", s.icon)} strokeWidth={2.25} />
      </span>
      {pulse ? (
        <span
          className={cn(
            "ai-avatar-ring pointer-events-none absolute rounded-full",
            s.ring,
          )}
          aria-hidden
        />
      ) : null}
    </span>
  );
}
