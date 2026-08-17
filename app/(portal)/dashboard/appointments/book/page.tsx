import { BookAppointmentClient } from "./_components/BookAppointmentClient";

type BookAppointmentPageProps = {
  searchParams: Promise<{ doctor?: string }>;
};

export default async function BookAppointmentPage({
  searchParams,
}: BookAppointmentPageProps) {
  const params = await searchParams;
  const doctorId = params.doctor ? Number(params.doctor) : undefined;
  const initialDoctorId =
    doctorId && Number.isFinite(doctorId) && doctorId > 0 ? doctorId : undefined;

  return <BookAppointmentClient initialDoctorId={initialDoctorId} />;
}
