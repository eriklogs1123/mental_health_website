"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createAdminDoctorApi,
  createDoctorAvailabilitySlotApi,
  createDoctorLunchBreakApi,
  deleteDoctorAvailabilitySlotApi,
  deleteDoctorLunchBreakApi,
  updateAdminDoctorApi,
  updateDoctorAvailabilitySlotApi,
  updateDoctorLunchBreakApi,
  verifyAdminDoctorApi,
} from "@/api/admin-doctors";
import type {
  StoreAvailabilitySlotPayload,
  StoreDoctorPayload,
  StoreLunchBreakPayload,
  UpdateAvailabilitySlotPayload,
  UpdateDoctorPayload,
  UpdateLunchBreakPayload,
} from "@/interface/doctor";

const DOCTORS_KEY = ["admin", "doctors"];

export function useCreateDoctorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: StoreDoctorPayload) => createAdminDoctorApi(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      toast.success("Doctor created successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to create doctor.");
    },
  });
}

export function useUpdateDoctorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateDoctorPayload }) =>
      updateAdminDoctorApi(id, payload),
    onSuccess: (_, { id }) => {
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, id] });
      toast.success("Doctor updated successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update doctor.");
    },
  });
}

export function useVerifyDoctorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isVerified }: { id: number; isVerified: boolean }) =>
      verifyAdminDoctorApi(id, isVerified),
    onSuccess: (_, { id, isVerified }) => {
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, id] });
      toast.success(
        isVerified ? "Doctor verified for patient booking." : "Doctor verification removed.",
      );
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update verification.");
    },
  });
}

export function useCreateAvailabilitySlotMutation(doctorId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: StoreAvailabilitySlotPayload) =>
      createDoctorAvailabilitySlotApi(doctorId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, doctorId, "slots"] });
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      toast.success("Availability slot added.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to add slot.");
    },
  });
}

export function useUpdateAvailabilitySlotMutation(doctorId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      slotId,
      payload,
    }: {
      slotId: number;
      payload: UpdateAvailabilitySlotPayload;
    }) => updateDoctorAvailabilitySlotApi(doctorId, slotId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, doctorId, "slots"] });
      toast.success("Slot updated.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update slot.");
    },
  });
}

export function useDeleteAvailabilitySlotMutation(doctorId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slotId: number) =>
      deleteDoctorAvailabilitySlotApi(doctorId, slotId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, doctorId, "slots"] });
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      toast.success("Slot removed.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to remove slot.");
    },
  });
}

export function useCreateLunchBreakMutation(doctorId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: StoreLunchBreakPayload) =>
      createDoctorLunchBreakApi(doctorId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, doctorId, "lunch"] });
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      toast.success("Lunch break saved.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to save lunch break.");
    },
  });
}

export function useUpdateLunchBreakMutation(doctorId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      breakId,
      payload,
    }: {
      breakId: number;
      payload: UpdateLunchBreakPayload;
    }) => updateDoctorLunchBreakApi(doctorId, breakId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, doctorId, "lunch"] });
      toast.success("Lunch break updated.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update lunch break.");
    },
  });
}

export function useDeleteLunchBreakMutation(doctorId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (breakId: number) => deleteDoctorLunchBreakApi(doctorId, breakId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [...DOCTORS_KEY, doctorId, "lunch"] });
      void queryClient.invalidateQueries({ queryKey: DOCTORS_KEY });
      toast.success("Lunch break removed.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to remove lunch break.");
    },
  });
}
