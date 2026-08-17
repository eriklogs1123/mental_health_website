import { PatientDetailClient } from "./_components/PatientDetailClient";

type PatientDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PatientDetailPage({
  params,
}: PatientDetailPageProps) {
  const { id } = await params;
  return <PatientDetailClient id={Number(id)} />;
}
