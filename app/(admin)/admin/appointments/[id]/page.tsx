import { AppointmentDetailClient } from "./_components/AppointmentDetailClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AppointmentDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <AppointmentDetailClient id={Number(id)} />;
}
