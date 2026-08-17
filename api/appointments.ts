import { api } from "@/api/api";
import type {
  ApiPaginatedResponse,
  ApiSuccessResponse,
} from "@/interface/common";
import type {
  Appointment,
  AppointmentListParams,
  AppointmentStatusUpdatePayload,
} from "@/interface/appointment";
import type { CreateAppointmentPayload } from "@/interface/public-doctor";

export async function getAppointmentsPaginatedApi(
  params: AppointmentListParams = {},
): Promise<ApiPaginatedResponse<Appointment>> {
  const result = await api.get<ApiPaginatedResponse<Appointment>>(
    "appointments",
    { params },
  );
  return result as unknown as ApiPaginatedResponse<Appointment>;
}

export async function createAppointmentApi(
  payload: CreateAppointmentPayload,
): Promise<Appointment> {
  const result = await api.post<ApiSuccessResponse<{ appointment: Appointment }>>(
    "appointments",
    payload,
  );
  const body = result as unknown as ApiSuccessResponse<{ appointment: Appointment }>;
  return body.data.appointment;
}

export async function updateAppointmentStatusApi(
  id: number,
  payload: AppointmentStatusUpdatePayload,
): Promise<Appointment> {
  const result = await api.patch<
    ApiSuccessResponse<{ appointment: Appointment }>
  >(`appointments/${id}/status`, payload);
  const body = result as unknown as ApiSuccessResponse<{
    appointment: Appointment;
  }>;
  return body.data.appointment;
}
