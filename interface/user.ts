export interface PatientProfile {
  id?: number;
  user_id?: number;
  date_of_birth?: string | null;
  gender?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  medical_history_summary?: string | null;
  preferred_language?: string | null;
}

export interface DoctorProfileSummary {
  id?: number;
  license_number?: string;
  specialization?: string;
  bio?: string | null;
  years_of_experience?: number | null;
  consultation_fee?: number | string | null;
  is_verified?: boolean;
}

export interface AppUser {
  id: number;
  name: string;
  email: string;
  role: string;
  phone?: string | null;
  avatar_url?: string | null;
  is_active?: boolean;
  last_login_at?: string | null;
  patient_profile?: PatientProfile | null;
  doctor_profile?: DoctorProfileSummary | null;
  created_at?: string;
  updated_at?: string;
}

export interface UpdateProfilePayload {
  name?: string;
  email?: string;
  phone?: string | null;
  avatar_url?: string | null;
  current_password?: string;
  password?: string;
  password_confirmation?: string;
  date_of_birth?: string | null;
  gender?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  medical_history_summary?: string | null;
  preferred_language?: string | null;
  bio?: string | null;
}
