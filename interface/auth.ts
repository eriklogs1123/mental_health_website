import type { AppUser } from "@/interface/user";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone?: string;
  role: "patient" | "doctor";
  license_number?: string;
  specialization?: string;
}

export interface LoginResponse {
  user: AppUser;
  token: string;
  token_type?: string;
}

export interface MeResponse {
  user: AppUser;
}
