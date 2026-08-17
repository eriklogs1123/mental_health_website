"use client";

import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "en", short: "EN" },
  { code: "my", short: "မြန်" },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

function resolveLanguage(language: string): LanguageCode {
  return language.toLowerCase().startsWith("my") ? "my" : "en";
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const current = resolveLanguage(i18n.resolvedLanguage ?? i18n.language);

  return (
    <div
      role="group"
      aria-label={t("common.language")}
      className={cn(
        "inline-flex items-center gap-1 rounded-lg border border-border/80 bg-background/80 p-0.5",
        className,
      )}
    >
      <Languages className="text-muted-foreground ml-1.5 size-3.5 shrink-0" aria-hidden />
      {LANGUAGES.map((lang) => {
        const active = current === lang.code;

        return (
          <button
            key={lang.code}
            type="button"
            aria-pressed={active}
            onClick={() => {
              void i18n.changeLanguage(lang.code);
            }}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {lang.short}
          </button>
        );
      })}
    </div>
  );
}
