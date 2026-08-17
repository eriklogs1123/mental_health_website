import { api } from "@/api/api";
import type {
  LoginCredentials,
  LoginResponse,
  MeResponse,
  RegisterPayload,
} from "@/interface/auth";
import type { ApiSuccessResponse } from "@/interface/common";
import type { AppUser, UpdateProfilePayload } from "@/interface/user";

export async function registerApi(
  payload: RegisterPayload,
): Promise<LoginResponse> {
  const result = await api.post<ApiSuccessResponse<LoginResponse>>(
    "auth/register",
    payload,
  );
  const body = result as unknown as ApiSuccessResponse<LoginResponse>;
  return body.data;
}

export async function loginApi(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const result = await api.post<ApiSuccessResponse<LoginResponse>>(
    "auth/login",
    credentials,
  );
  const body = result as unknown as ApiSuccessResponse<LoginResponse>;
  return body.data;
}

export async function logoutApi(): Promise<void> {
  await api.post<ApiSuccessResponse<null>>("auth/logout");
}

export async function getCurrentUserApi(): Promise<AppUser> {
  const result = await api.get<ApiSuccessResponse<MeResponse>>("auth/me");
  const body = result as unknown as ApiSuccessResponse<MeResponse>;
  return body.data.user;
}

export async function updateProfileApi(
  payload: UpdateProfilePayload,
): Promise<AppUser> {
  const bodyPayload = { ...payload };
  delete bodyPayload.password_confirmation;

  const result = await api.patch<ApiSuccessResponse<MeResponse>>(
    "auth/profile",
    bodyPayload,
  );
  const body = result as unknown as ApiSuccessResponse<MeResponse>;
  return body.data.user;
}
