import { api } from "@/api/api";
import type { ApiSuccessResponse } from "@/interface/common";

export type HealthStatus = {
  status?: string;
  service?: string;
  timestamp?: string;
};

export async function getHealthApi(): Promise<HealthStatus> {
  const result = await api.get<ApiSuccessResponse<HealthStatus>>("health");
  const body = result as unknown as ApiSuccessResponse<HealthStatus>;
  return body.data ?? {};
}
