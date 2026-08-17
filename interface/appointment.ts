import type { AppUser } from "@/interface/user";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "no_show";

export interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  scheduled_at?: string;
  scheduled_end_at?: string;
  duration_minutes?: number | null;
  status?: AppointmentStatus | string;
  patient_reason?: string | null;
  cancellation_reason?: string | null;
  booked_via?: string | null;
  ai_chat_session_id?: number | null;
  patient?: AppUser;
  doctor?: AppUser;
  video_consultation?: {
    id?: number;
    room_id?: string;
    status?: string;
  } | null;
  created_at?: string;
  updated_at?: string;
}

export interface AppointmentListParams {
  page?: number;
  per_page?: number;
  status?: AppointmentStatus;
}

export interface AppointmentStatusUpdatePayload {
  status: AppointmentStatus;
  cancellation_reason?: string | null;
}
