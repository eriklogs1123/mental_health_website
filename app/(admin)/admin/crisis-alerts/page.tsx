import { redirect } from "next/navigation";

export default function CrisisAlertsPage() {
  redirect("/admin/crisis-alerts/list");
}
