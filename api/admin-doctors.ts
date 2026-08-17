import { api } from "@/api/api";
import type {
  ApiPaginatedResponse,
  ApiSuccessResponse,
} from "@/interface/common";
import type {
  AdminDoctor,
  DoctorAvailabilitySlot,
  DoctorLunchBreak,
  DoctorListParams,
  StoreAvailabilitySlotPayload,
  StoreDoctorPayload,
  StoreLunchBreakPayload,
  UpdateAvailabilitySlotPayload,
  UpdateDoctorPayload,
  UpdateLunchBreakPayload,
} from "@/interface/doctor";

export async function getAdminDoctorsPaginatedApi(
  params: DoctorListParams = {},
): Promise<ApiPaginatedResponse<AdminDoctor>> {
  const result = await api.get<ApiPaginatedResponse<AdminDoctor>>("admin/doctors", {
    params,
  });
  return result as unknown as ApiPaginatedResponse<AdminDoctor>;
}

export async function getAdminDoctorApi(id: number): Promise<AdminDoctor> {
  const result = await api.get<ApiSuccessResponse<{ doctor: AdminDoctor }>>(
    `admin/doctors/${id}`,
  );
  const body = result as unknown as ApiSuccessResponse<{ doctor: AdminDoctor }>;
  return body.data.doctor;
}

export async function createAdminDoctorApi(
  payload: StoreDoctorPayload,
): Promise<AdminDoctor> {
  const result = await api.post<ApiSuccessResponse<{ doctor: AdminDoctor }>>(
    "admin/doctors",
    payload,
  );
  const body = result as unknown as ApiSuccessResponse<{ doctor: AdminDoctor }>;
  return body.data.doctor;
}

export async function updateAdminDoctorApi(
  id: number,
  payload: UpdateDoctorPayload,
): Promise<AdminDoctor> {
  const result = await api.patch<ApiSuccessResponse<{ doctor: AdminDoctor }>>(
    `admin/doctors/${id}`,
    payload,
  );
  const body = result as unknown as ApiSuccessResponse<{ doctor: AdminDoctor }>;
  return body.data.doctor;
}

export async function verifyAdminDoctorApi(
  id: number,
  isVerified: boolean,
): Promise<AdminDoctor> {
  const result = await api.patch<ApiSuccessResponse<{ doctor: AdminDoctor }>>(
    `admin/doctors/${id}/verify`,
    { is_verified: isVerified },
  );
  const body = result as unknown as ApiSuccessResponse<{ doctor: AdminDoctor }>;
  return body.data.doctor;
}

export async function getDoctorAvailabilitySlotsApi(
  doctorId: number,
): Promise<DoctorAvailabilitySlot[]> {
  const result = await api.get<
    ApiSuccessResponse<{ slots: DoctorAvailabilitySlot[] }>
  >(`admin/doctors/${doctorId}/availability-slots`);
  const body = result as unknown as ApiSuccessResponse<{
    slots: DoctorAvailabilitySlot[];
  }>;
  return body.data.slots ?? [];
}

export async function createDoctorAvailabilitySlotApi(
  doctorId: number,
  payload: StoreAvailabilitySlotPayload,
): Promise<DoctorAvailabilitySlot> {
  const result = await api.post<
    ApiSuccessResponse<{ slot: DoctorAvailabilitySlot }>
  >(`admin/doctors/${doctorId}/availability-slots`, payload);
  const body = result as unknown as ApiSuccessResponse<{
    slot: DoctorAvailabilitySlot;
  }>;
  return body.data.slot;
}

export async function updateDoctorAvailabilitySlotApi(
  doctorId: number,
  slotId: number,
  payload: UpdateAvailabilitySlotPayload,
): Promise<DoctorAvailabilitySlot> {
  const result = await api.patch<
    ApiSuccessResponse<{ slot: DoctorAvailabilitySlot }>
  >(`admin/doctors/${doctorId}/availability-slots/${slotId}`, payload);
  const body = result as unknown as ApiSuccessResponse<{
    slot: DoctorAvailabilitySlot;
  }>;
  return body.data.slot;
}

export async function deleteDoctorAvailabilitySlotApi(
  doctorId: number,
  slotId: number,
): Promise<void> {
  await api.delete(`admin/doctors/${doctorId}/availability-slots/${slotId}`);
}

export async function getDoctorLunchBreaksApi(
  doctorId: number,
): Promise<DoctorLunchBreak[]> {
  const result = await api.get<
    ApiSuccessResponse<{ lunch_breaks: DoctorLunchBreak[] }>
  >(`admin/doctors/${doctorId}/lunch-breaks`);
  const body = result as unknown as ApiSuccessResponse<{
    lunch_breaks: DoctorLunchBreak[];
  }>;
  return body.data.lunch_breaks ?? [];
}

export async function createDoctorLunchBreakApi(
  doctorId: number,
  payload: StoreLunchBreakPayload,
): Promise<DoctorLunchBreak> {
  const result = await api.post<
    ApiSuccessResponse<{ lunch_break: DoctorLunchBreak }>
  >(`admin/doctors/${doctorId}/lunch-breaks`, payload);
  const body = result as unknown as ApiSuccessResponse<{
    lunch_break: DoctorLunchBreak;
  }>;
  return body.data.lunch_break;
}

export async function updateDoctorLunchBreakApi(
  doctorId: number,
  breakId: number,
  payload: UpdateLunchBreakPayload,
): Promise<DoctorLunchBreak> {
  const result = await api.patch<
    ApiSuccessResponse<{ lunch_break: DoctorLunchBreak }>
  >(`admin/doctors/${doctorId}/lunch-breaks/${breakId}`, payload);
  const body = result as unknown as ApiSuccessResponse<{
    lunch_break: DoctorLunchBreak;
  }>;
  return body.data.lunch_break;
}

export async function deleteDoctorLunchBreakApi(
  doctorId: number,
  breakId: number,
): Promise<void> {
  await api.delete(`admin/doctors/${doctorId}/lunch-breaks/${breakId}`);
}
