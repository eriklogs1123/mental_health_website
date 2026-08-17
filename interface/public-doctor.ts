import type { AppUser } from "@/interface/user";

export interface DoctorProfilePublic {
  id?: number;
  specialization: string;
  bio?: string | null;
  years_of_experience?: number | null;
  consultation_fee?: number | string | null;
}

export interface DoctorPreviewSlot {
  time: string;
  label: string;
}

export interface PublicDoctor extends AppUser {
  doctor_profile?: DoctorProfilePublic;
  preview_slots?: DoctorPreviewSlot[];
}

export interface DoctorListParams {
  page?: number;
  per_page?: number;
  search?: string;
  specialization?: string;
  date?: string;
}

export type BookableSlotPeriod = "morning" | "afternoon" | "evening";

export type BookableSlotStatus = "available" | "booked" | "past" | "break";

export interface BookableSlot {
  time: string;
  label: string;
  period: BookableSlotPeriod;
  status: BookableSlotStatus;
  scheduled_at: string;
}

export interface DoctorAvailableSlotsResponse {
  date: string;
  slots: BookableSlot[];
  open_count: number;
}

export interface CreateAppointmentPayload {
  doctor_id: number;
  scheduled_at: string;
  duration_minutes?: number;
  patient_reason?: string | null;
  booked_via?: "web" | "ai_referral";
}
