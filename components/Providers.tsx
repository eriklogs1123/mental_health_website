"use client";

import { I18nProvider } from "@/components/I18nProvider";
import { AppShellProvider } from "@/components/provider/AppShellProvider";
import { AuthProvider } from "@/components/provider/AuthProvider";
import { BreadcrumbProvider } from "@/components/provider/BreadcrumbProvider";
import { QueryProvider } from "@/components/provider/QueryProvider";
import { ThemeProvider } from "@/components/provider/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <QueryProvider>
        <I18nProvider>
          <AuthProvider>
            <BreadcrumbProvider>
              <AppShellProvider>{children}</AppShellProvider>
              <Toaster position="top-right" />
            </BreadcrumbProvider>
          </AuthProvider>
        </I18nProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
