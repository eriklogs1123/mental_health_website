import type { AppUser } from "@/interface/user";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AppUser;
  token: string;
  token_type?: string;
}

export interface MeResponse {
  user: AppUser;
}
