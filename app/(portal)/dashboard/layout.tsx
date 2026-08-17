import { PortalShell } from "@/components/layout/PortalShell";
import { PortalFooter } from "@/components/portal/PortalFooter";
import { AiAssistantPopup } from "@/components/portal/ai/AiAssistantPopup";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalShell footer={<PortalFooter />}>
      {children}
      <AiAssistantPopup />
    </PortalShell>
  );
}
