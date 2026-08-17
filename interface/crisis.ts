import type { AppUser } from "@/interface/user";

export type CrisisAlertStatus =
  | "pending"
  | "reviewed"
  | "escalated"
  | "resolved";

export type CrisisSeverity = "low" | "medium" | "high" | string;

export interface CrisisAlert {
  id: number;
  ai_chat_session_id?: number;
  chat_message_id?: number;
  patient_id?: number;
  severity?: CrisisSeverity;
  detected_keywords?: string[] | null;
  status?: CrisisAlertStatus | string;
  admin_notes?: string | null;
  reviewed_by?: number | null;
  reviewed_at?: string | null;
  patient?: AppUser;
  created_at?: string;
  updated_at?: string;
}

export interface CrisisAlertListParams {
  page?: number;
  per_page?: number;
  status?: CrisisAlertStatus;
}

export interface CrisisAlertUpdatePayload {
  status: CrisisAlertStatus;
  admin_notes?: string | null;
}
