import { api } from "@/api/api";
import type {
  ApiPaginatedResponse,
  ApiSuccessResponse,
} from "@/interface/common";
import type {
  CrisisAlert,
  CrisisAlertListParams,
  CrisisAlertUpdatePayload,
} from "@/interface/crisis";

export async function getCrisisAlertsPaginatedApi(
  params: CrisisAlertListParams = {},
): Promise<ApiPaginatedResponse<CrisisAlert>> {
  const result = await api.get<ApiPaginatedResponse<CrisisAlert>>(
    "admin/crisis-alerts",
    { params },
  );
  return result as unknown as ApiPaginatedResponse<CrisisAlert>;
}

/** @deprecated Use getCrisisAlertsPaginatedApi */
export async function getCrisisAlertsApi(): Promise<CrisisAlert[]> {
  const result = await getCrisisAlertsPaginatedApi({ per_page: 100 });
  return result.data ?? [];
}

export async function updateCrisisAlertApi(
  id: number,
  payload: CrisisAlertUpdatePayload,
): Promise<CrisisAlert> {
  const result = await api.patch<
    ApiSuccessResponse<{ crisis_alert: CrisisAlert }>
  >(`admin/crisis-alerts/${id}`, payload);
  const body = result as unknown as ApiSuccessResponse<{
    crisis_alert: CrisisAlert;
  }>;
  return body.data.crisis_alert;
}
