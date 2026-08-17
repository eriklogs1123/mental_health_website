import type { BookableSlot, BookableSlotPeriod } from "@/interface/public-doctor";

export function doctorInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function formatConsultationFee(fee?: number | string | null): string {
  if (fee == null || fee === "") return "—";
  return `$${Number(fee).toFixed(0)}`;
}

export function todayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const PERIOD_ORDER: BookableSlotPeriod[] = ["morning", "afternoon", "evening"];

const PERIOD_LABELS: Record<BookableSlotPeriod, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
};

export function groupSlotsByPeriod(
  slots: BookableSlot[],
): { period: BookableSlotPeriod; label: string; slots: BookableSlot[] }[] {
  return PERIOD_ORDER.map((period) => ({
    period,
    label: PERIOD_LABELS[period],
    slots: slots.filter((slot) => slot.period === period),
  })).filter((group) => group.slots.length > 0);
}

export function collectSpecializations(
  doctors: { doctor_profile?: { specialization?: string } | null }[],
): string[] {
  const set = new Set<string>();
  for (const doctor of doctors) {
    const spec = doctor.doctor_profile?.specialization?.trim();
    if (spec) set.add(spec);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}
