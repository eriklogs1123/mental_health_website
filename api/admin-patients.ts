import { api } from "@/api/api";
import type {
  ApiPaginatedResponse,
  ApiSuccessResponse,
} from "@/interface/common";
import type { AdminPatient, PatientListParams } from "@/interface/patient";

export async function getAdminPatientsPaginatedApi(
  params: PatientListParams = {},
): Promise<ApiPaginatedResponse<AdminPatient>> {
  const result = await api.get<ApiPaginatedResponse<AdminPatient>>(
    "admin/patients",
    { params },
  );
  return result as unknown as ApiPaginatedResponse<AdminPatient>;
}

export async function getAdminPatientApi(id: number): Promise<AdminPatient> {
  const result = await api.get<ApiSuccessResponse<{ patient: AdminPatient }>>(
    `admin/patients/${id}`,
  );
  const body = result as unknown as ApiSuccessResponse<{ patient: AdminPatient }>;
  return body.data.patient;
}
