import type { Appointment } from "@/interface/appointment";
import type { CrisisAlert } from "@/interface/crisis";
import type { PatientProfile } from "@/interface/user";

export interface AdminPatient {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  avatar_url?: string | null;
  is_active?: boolean;
  last_login_at?: string | null;
  patient_profile?: PatientProfile | null;
  appointments_count?: number;
  ai_chat_sessions_count?: number;
  crisis_alerts_count?: number;
  recent_appointments?: Appointment[];
  recent_crisis_alerts?: CrisisAlert[];
  created_at?: string;
  updated_at?: string;
}

export interface PatientListParams {
  page?: number;
  per_page?: number;
  search?: string;
  is_active?: boolean;
}
