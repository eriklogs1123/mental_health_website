"use client";

import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSettingsBreadcrumb } from "../_hooks/useSettingsBreadcrumb";

export function SettingsClient() {
  useSettingsBreadcrumb();
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.settings.title")}
        subtitle={t("admin.settings.subtitle")}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.settings.general")}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-2 text-sm">
            <p>{t("admin.settings.generalHint")}</p>
            <p>
              <span className="text-foreground font-medium">API:</span>{" "}
              {process.env.NEXT_PUBLIC_API_BASE_URL ?? "—"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.settings.language")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-muted-foreground">{t("admin.settings.languageHint")}</p>
            <LanguageSwitcher />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.settings.notifications")}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-sm">
            {t("admin.settings.notificationsHint")}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
