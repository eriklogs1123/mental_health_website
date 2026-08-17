const DEFAULT_DURATION_MINUTES = 30;

function parseDate(value?: string | null): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDateOnly(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(value?: string | null): string {
  const date = parseDate(value);
  if (!date) return "—";
  return date.toLocaleString();
}

export function formatAppointmentDate(value?: string | null): string {
  const date = parseDate(value);
  if (!date) return "—";
  return formatDateOnly(date);
}

export function formatAppointmentTimeRange(
  scheduledAt?: string | null,
  durationMinutes?: number | null,
  scheduledEndAt?: string | null,
): string {
  const start = parseDate(scheduledAt);
  if (!start) return "—";

  const end =
    parseDate(scheduledEndAt) ??
    new Date(start.getTime() + (durationMinutes ?? DEFAULT_DURATION_MINUTES) * 60_000);

  return `${formatTime(start)} – ${formatTime(end)}`;
}

export function formatAppointmentSchedule(
  scheduledAt?: string | null,
  durationMinutes?: number | null,
  scheduledEndAt?: string | null,
): { date: string; timeRange: string } {
  return {
    date: formatAppointmentDate(scheduledAt),
    timeRange: formatAppointmentTimeRange(
      scheduledAt,
      durationMinutes,
      scheduledEndAt,
    ),
  };
}

export const APPOINTMENT_SLOT_MINUTES = DEFAULT_DURATION_MINUTES;

export function formatRelativeSessionDate(value?: string | null): string {
  const date = parseDate(value);
  if (!date) return "—";

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfDate.getTime()) / 86_400_000,
  );

  if (diffDays === 0) {
    return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) {
    return date.toLocaleDateString(undefined, { weekday: "short" });
  }

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}
