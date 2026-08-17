"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createAppointmentApi,
  updateAppointmentStatusApi,
} from "@/api/appointments";
import type { AppointmentStatusUpdatePayload } from "@/interface/appointment";
import type { CreateAppointmentPayload } from "@/interface/public-doctor";

const APPOINTMENTS_KEY = ["admin", "appointments"];

export function useCreateAppointmentMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: CreateAppointmentPayload) => createAppointmentApi(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["appointments"] });
      void queryClient.invalidateQueries({ queryKey: ["appointments", "my"] });
      void queryClient.invalidateQueries({ queryKey: ["doctors"] });
      toast.success("Your appointment has been requested.");
      router.push("/dashboard/appointments");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not book this appointment.");
    },
  });
}

export function useUpdateAppointmentStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: AppointmentStatusUpdatePayload;
    }) => updateAppointmentStatusApi(id, payload),
    onSuccess: (_, { id }) => {
      void queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY });
      void queryClient.invalidateQueries({ queryKey: [...APPOINTMENTS_KEY, id] });
      toast.success("Appointment updated successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update appointment.");
    },
  });
}
