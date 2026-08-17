"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateCrisisAlertApi } from "@/api/crisis";
import type { CrisisAlertUpdatePayload } from "@/interface/crisis";

const CRISIS_ALERTS_KEY = ["admin", "crisis-alerts"];

export function useUpdateCrisisAlertMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: CrisisAlertUpdatePayload;
    }) => updateCrisisAlertApi(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CRISIS_ALERTS_KEY });
      toast.success("Crisis alert updated successfully.");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update crisis alert.");
    },
  });
}
