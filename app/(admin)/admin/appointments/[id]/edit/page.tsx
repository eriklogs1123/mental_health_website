import { AppointmentEditClient } from "./_components/AppointmentEditClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AppointmentEditPage({ params }: PageProps) {
  const { id } = await params;
  return <AppointmentEditClient id={Number(id)} />;
}
