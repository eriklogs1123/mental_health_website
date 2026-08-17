"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDoctorAvailableSlotsApi, getDoctorsPaginatedApi } from "@/api/doctors";
import type { BookableSlot, PublicDoctor } from "@/interface/public-doctor";
import { collectSpecializations, todayIsoDate } from "@/lib/booking";

export function useBookAppointment(initialDoctorId?: number) {
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [date, setDate] = useState(todayIsoDate());
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(
    initialDoctorId ?? null,
  );
  const [selectedSlot, setSelectedSlot] = useState<BookableSlot | null>(null);
  const [patientReason, setPatientReason] = useState("");

  const doctorsQuery = useQuery({
    queryKey: ["doctors", "book", search, specialization, date],
    queryFn: () =>
      getDoctorsPaginatedApi({
        per_page: 50,
        date,
        ...(search ? { search } : {}),
        ...(specialization ? { specialization } : {}),
      }),
  });

  const doctors = doctorsQuery.data?.data ?? [];

  const specialties = useMemo(
    () => collectSpecializations(doctors),
    [doctors],
  );

  const selectedDoctor: PublicDoctor | undefined = useMemo(() => {
    if (!selectedDoctorId) return undefined;
    return doctors.find((d) => d.id === selectedDoctorId);
  }, [doctors, selectedDoctorId]);

  const slotsQuery = useQuery({
    queryKey: ["doctors", selectedDoctorId, "slots", date],
    queryFn: () => getDoctorAvailableSlotsApi(selectedDoctorId!, date),
    enabled: Boolean(selectedDoctorId && date),
  });

  const selectDoctor = useCallback((id: number) => {
    setSelectedDoctorId(id);
    setSelectedSlot(null);
  }, []);

  const selectDate = useCallback((value: string) => {
    setDate(value);
    setSelectedSlot(null);
  }, []);

  return {
    search,
    setSearch,
    specialization,
    setSpecialization,
    date,
    selectDate,
    doctors,
    doctorsLoading: doctorsQuery.isLoading,
    doctorCount: doctorsQuery.data?.meta?.total ?? doctors.length,
    specialties,
    selectedDoctorId,
    selectedDoctor,
    selectDoctor,
    selectedSlot,
    setSelectedSlot,
    slots: slotsQuery.data?.slots ?? [],
    openCount: slotsQuery.data?.open_count ?? 0,
    slotsLoading: slotsQuery.isLoading,
    patientReason,
    setPatientReason,
  };
}
