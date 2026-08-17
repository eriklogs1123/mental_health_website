import { DoctorAvailabilityClient } from "./_components/DoctorAvailabilityClient";

type DoctorAvailabilityPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DoctorAvailabilityPage({
  params,
}: DoctorAvailabilityPageProps) {
  const { id } = await params;
  return <DoctorAvailabilityClient doctorId={Number(id)} />;
}
