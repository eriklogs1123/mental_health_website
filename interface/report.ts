export interface AdminReportCounts {
  total: number;
  active?: number;
  verified?: number;
  upcoming?: number;
  open?: number;
  sessions?: number;
  crisis_flagged?: number;
  by_status?: Record<string, number>;
  by_severity?: Record<string, number>;
}

export interface AdminReport {
  patients: AdminReportCounts;
  doctors: AdminReportCounts;
  appointments: AdminReportCounts;
  crisis_alerts: AdminReportCounts;
  ai_chat: AdminReportCounts;
}
