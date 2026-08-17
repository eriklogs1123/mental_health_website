"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Calendar, ChevronRight, Clock, MapPin, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PortalPageHeader } from "@/components/portal/PortalPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCreateAppointmentMutation } from "@/hooks/useAppointmentMutations";
import type { BookableSlot, PublicDoctor } from "@/interface/public-doctor";
import {
  doctorInitials,
  formatConsultationFee,
  groupSlotsByPeriod,
  todayIsoDate,
} from "@/lib/booking";
import { APPOINTMENT_SLOT_MINUTES } from "@/lib/date";
import { cn } from "@/lib/utils";
import { useBookAppointment } from "../_hooks/useBookAppointment";

type BookAppointmentClientProps = {
  initialDoctorId?: number;
};

export function BookAppointmentClient({ initialDoctorId }: BookAppointmentClientProps) {
  const { t } = useTranslation();
  const { mutate: bookAppointment, isPending: booking } = useCreateAppointmentMutation();

  const {
    search,
    setSearch,
    specialization,
    setSpecialization,
    date,
    selectDate,
    doctors,
    doctorsLoading,
    doctorCount,
    specialties,
    selectedDoctorId,
    selectedDoctor,
    selectDoctor,
    selectedSlot,
    setSelectedSlot,
    slots,
    openCount,
    slotsLoading,
    patientReason,
    setPatientReason,
  } = useBookAppointment(initialDoctorId);

  useEffect(() => {
    if (initialDoctorId && doctors.length > 0 && !selectedDoctorId) {
      const exists = doctors.some((d) => d.id === initialDoctorId);
      if (exists) selectDoctor(initialDoctorId);
    }
  }, [initialDoctorId, doctors, selectedDoctorId, selectDoctor]);

  useEffect(() => {
    if (!selectedDoctorId && doctors.length > 0) {
      selectDoctor(doctors[0].id);
    }
  }, [doctors, selectedDoctorId, selectDoctor]);

  const handleBook = () => {
    if (!selectedDoctor || !selectedSlot) return;
    bookAppointment({
      doctor_id: selectedDoctor.id,
      scheduled_at: selectedSlot.scheduled_at,
      duration_minutes: APPOINTMENT_SLOT_MINUTES,
      patient_reason: patientReason.trim() || null,
      booked_via: "web",
    });
  };

  const minDate = todayIsoDate();

  return (
    <div className="app-container portal-page">
      <PortalPageHeader
        title={t("portal.booking.title")}
        subtitle={t("portal.booking.subtitle")}
        action={
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/dashboard/appointments">
              {t("portal.appointments.patientTitle")}
            </Link>
          </Button>
        }
      />

        <Card className="surface mb-6 overflow-hidden border-border/60">
          <CardContent className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_200px_180px] lg:items-end">
            <div className="relative">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("portal.booking.searchPlaceholder")}
                className="border-input h-11 w-full rounded-xl border bg-background/80 pr-3 pl-10 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-muted-foreground text-xs font-medium">
                {t("portal.booking.specialty")}
              </label>
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="border-input h-11 w-full rounded-xl border bg-background/80 px-3 text-sm"
              >
                <option value="">{t("portal.booking.allSpecialties")}</option>
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-muted-foreground text-xs font-medium">
                {t("portal.booking.date")}
              </label>
              <div className="relative">
                <Calendar className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <input
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => selectDate(e.target.value)}
                  className="border-input h-11 w-full rounded-xl border bg-background/80 pr-3 pl-10 text-sm"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-muted-foreground mb-4 text-sm">
          {t("portal.booking.doctorsFound", { count: doctorCount })}
        </p>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="space-y-3">
            {doctorsLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-muted/60 h-28 animate-pulse rounded-2xl" />
                ))
              : doctors.length === 0
                ? (
                    <Card className="surface p-8 text-center">
                      <p className="text-muted-foreground text-sm">
                        {t("portal.booking.noDoctors")}
                      </p>
                    </Card>
                  )
                : doctors.map((doctor) => (
                    <DoctorListCard
                      key={doctor.id}
                      doctor={doctor}
                      selected={doctor.id === selectedDoctorId}
                      onSelect={() => selectDoctor(doctor.id)}
                      moreLabel={t("portal.booking.moreSlots")}
                      noSlotsLabel={t("portal.booking.noPreviewSlots")}
                      yearsExpLabel={(count) =>
                        t("portal.booking.yearsExp", { count })
                      }
                      videoVisitLabel={t("portal.booking.videoVisit")}
                    />
                  ))}
          </div>

          <DoctorBookingPanel
            doctor={selectedDoctor}
            date={date}
            slots={slots}
            openCount={openCount}
            loading={slotsLoading}
            selectedSlot={selectedSlot}
            onSelectSlot={setSelectedSlot}
            patientReason={patientReason}
            onPatientReasonChange={setPatientReason}
            onBook={handleBook}
            booking={booking}
            t={t}
          />
        </div>
    </div>
  );
}

function DoctorListCard({
  doctor,
  selected,
  onSelect,
  moreLabel,
  noSlotsLabel,
  yearsExpLabel,
  videoVisitLabel,
}: {
  doctor: PublicDoctor;
  selected: boolean;
  onSelect: () => void;
  moreLabel: string;
  noSlotsLabel: string;
  yearsExpLabel: (count: number) => string;
  videoVisitLabel: string;
}) {
  const profile = doctor.doctor_profile;
  const preview = doctor.preview_slots ?? [];
  const experience = profile?.years_of_experience;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "surface flex w-full gap-4 rounded-2xl border p-4 text-left transition-all",
        selected
          ? "border-primary/40 bg-primary/5 ring-primary/20 ring-2"
          : "border-border/60 bg-card/80 hover:border-primary/25 hover:bg-accent/20",
      )}
    >
      <span className="bg-primary/15 text-primary flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-semibold">
        {doctorInitials(doctor.name)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold">{doctor.name}</p>
            <p className="text-primary text-sm font-medium">
              {profile?.specialization ?? "—"}
            </p>
          </div>
          <ChevronRight className="text-muted-foreground mt-1 size-5 shrink-0" />
        </div>
        <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          {experience != null ? (
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              {yearsExpLabel(experience)}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" />
            {videoVisitLabel}
          </span>
        </div>
        {preview.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {preview.map((slot) => (
              <span
                key={slot.time}
                className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
              >
                {slot.label}
              </span>
            ))}
            {preview.length >= 3 ? (
              <span className="text-primary text-xs font-medium">{moreLabel}</span>
            ) : null}
          </div>
        ) : (
          <p className="text-muted-foreground mt-2 text-xs">{noSlotsLabel}</p>
        )}
      </div>
    </button>
  );
}

function DoctorBookingPanel({
  doctor,
  date,
  slots,
  openCount,
  loading,
  selectedSlot,
  onSelectSlot,
  patientReason,
  onPatientReasonChange,
  onBook,
  booking,
  t,
}: {
  doctor?: PublicDoctor;
  date: string;
  slots: BookableSlot[];
  openCount: number;
  loading: boolean;
  selectedSlot: BookableSlot | null;
  onSelectSlot: (slot: BookableSlot | null) => void;
  patientReason: string;
  onPatientReasonChange: (value: string) => void;
  onBook: () => void;
  booking: boolean;
  t: (key: string, options?: Record<string, unknown>) => string;
}) {
  if (!doctor) {
    return (
      <Card className="surface flex min-h-[420px] items-center justify-center p-8">
        <p className="text-muted-foreground text-sm">{t("portal.booking.selectDoctor")}</p>
      </Card>
    );
  }

  const profile = doctor.doctor_profile;
  const groups = groupSlotsByPeriod(slots);
  const fee = formatConsultationFee(profile?.consultation_fee);

  return (
    <Card className="surface sticky top-24 overflow-hidden border-border/60">
      <div className="border-b border-border/50 bg-accent/25 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <span className="bg-primary text-primary-foreground flex size-14 items-center justify-center rounded-full text-lg font-semibold">
              {doctorInitials(doctor.name)}
            </span>
            <div>
              <h2 className="text-lg font-semibold">{doctor.name}</h2>
              <p className="text-muted-foreground text-sm">
                {profile?.specialization ?? "—"}
                {profile?.years_of_experience != null
                  ? ` · ${profile.years_of_experience} yrs experience`
                  : ""}
              </p>
              <p className="text-muted-foreground mt-1 inline-flex items-center gap-1 text-xs">
                <MapPin className="size-3.5" />
                {t("portal.booking.videoVisit")}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold text-primary">{fee}</p>
            <p className="text-muted-foreground text-xs">{t("portal.booking.perVisit")}</p>
          </div>
        </div>
      </div>

      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="text-primary size-5" />
            <h3 className="font-semibold">{t("portal.booking.availableSlots")}</h3>
          </div>
          <span className="text-muted-foreground text-xs">
            {loading
              ? "…"
              : t("portal.booking.slotsOpen", { count: openCount })}
          </span>
        </div>

        {loading ? (
          <div className="bg-muted/60 h-40 animate-pulse rounded-xl" />
        ) : groups.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t("portal.booking.noSlotsDay")}</p>
        ) : (
          <div className="space-y-5">
            {groups.map((group) => (
              <div key={group.period}>
                <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wider uppercase">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.slots.map((slot) => {
                    const isSelected = selectedSlot?.time === slot.time;
                    const disabled = slot.status !== "available";

                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={disabled}
                        onClick={() => onSelectSlot(isSelected ? null : slot)}
                        className={cn(
                          "min-w-[5.5rem] rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                          disabled &&
                            "text-muted-foreground/60 cursor-not-allowed border-transparent bg-transparent",
                          !disabled &&
                            !isSelected &&
                            "border-border bg-background hover:border-primary/40 hover:bg-primary/5",
                          isSelected &&
                            "border-primary bg-primary text-primary-foreground",
                        )}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="patient-reason">
            {t("portal.booking.reasonOptional")}
          </label>
          <textarea
            id="patient-reason"
            rows={2}
            value={patientReason}
            onChange={(e) => onPatientReasonChange(e.target.value)}
            placeholder={t("portal.booking.reasonPlaceholder")}
            className="border-input w-full rounded-xl border bg-background/80 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-border/50 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-sm">
            {selectedSlot
              ? t("portal.booking.selectedTime", {
                  time: selectedSlot.label,
                  date,
                })
              : t("portal.booking.selectSlotPrompt")}
          </p>
          <Button
            type="button"
            size="lg"
            className="rounded-full px-8"
            disabled={!selectedSlot || booking}
            onClick={onBook}
          >
            {booking ? t("portal.booking.booking") : t("portal.booking.bookNow")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
