import { api } from "@/api/api";
import type { ApiPaginatedResponse, ApiSuccessResponse } from "@/interface/common";
import type {
  DoctorAvailableSlotsResponse,
  DoctorListParams,
  PublicDoctor,
} from "@/interface/public-doctor";

export async function getDoctorsPaginatedApi(
  params: DoctorListParams = {},
): Promise<ApiPaginatedResponse<PublicDoctor>> {
  const result = await api.get<ApiPaginatedResponse<PublicDoctor>>("doctors", {
    params: { per_page: 50, ...params },
  });
  return result as unknown as ApiPaginatedResponse<PublicDoctor>;
}

/** @deprecated Use getDoctorsPaginatedApi — kept for dashboard teaser */
export async function getDoctorsApi(): Promise<PublicDoctor[]> {
  const response = await getDoctorsPaginatedApi({ per_page: 12 });
  return response.data ?? [];
}

export async function getDoctorAvailableSlotsApi(
  doctorId: number,
  date: string,
): Promise<DoctorAvailableSlotsResponse> {
  const result = await api.get<ApiSuccessResponse<DoctorAvailableSlotsResponse>>(
    `doctors/${doctorId}/available-slots`,
    { params: { date } },
  );
  const body = result as unknown as ApiSuccessResponse<DoctorAvailableSlotsResponse>;
  return body.data;
}
