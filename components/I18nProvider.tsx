"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n/config";

function syncDocumentLanguage(language: string) {
  document.documentElement.lang = language.toLowerCase().startsWith("my") ? "my" : "en";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    syncDocumentLanguage(i18n.resolvedLanguage ?? i18n.language);
    i18n.on("languageChanged", syncDocumentLanguage);

    return () => {
      i18n.off("languageChanged", syncDocumentLanguage);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
