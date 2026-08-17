export interface DoctorAvailabilitySlot {
  id: number;
  doctor_profile_id: number;
  day_of_week: number;
  day_name?: string;
  start_time: string;
  end_time: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface DoctorProfile {
  id: number;
  user_id: number;
  license_number: string;
  specialization: string;
  bio?: string | null;
  years_of_experience?: number | null;
  consultation_fee?: number | string | null;
  is_verified: boolean;
  availability_slots?: DoctorAvailabilitySlot[];
  active_slots_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface AdminDoctor {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  is_active: boolean;
  doctor_profile?: DoctorProfile;
  created_at?: string;
  updated_at?: string;
}

export interface DoctorListParams {
  page?: number;
  per_page?: number;
  search?: string;
  is_verified?: boolean;
}

export interface StoreDoctorPayload {
  name: string;
  email: string;
  password: string;
  phone?: string | null;
  is_active?: boolean;
  license_number: string;
  specialization: string;
  bio?: string | null;
  years_of_experience?: number | null;
  consultation_fee?: number | null;
  is_verified?: boolean;
}

export type UpdateDoctorPayload = Partial<
  Omit<StoreDoctorPayload, "password"> & { password?: string }
>;

export interface StoreAvailabilitySlotPayload {
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_active?: boolean;
}

export type UpdateAvailabilitySlotPayload = Partial<StoreAvailabilitySlotPayload>;

export interface DoctorLunchBreak {
  id: number;
  doctor_profile_id: number;
  day_of_week: number;
  day_name?: string;
  start_time: string;
  end_time: string;
  label: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface StoreLunchBreakPayload {
  day_of_week: number;
  start_time: string;
  end_time: string;
  label?: string;
  is_active?: boolean;
}

export type UpdateLunchBreakPayload = Partial<StoreLunchBreakPayload>;
