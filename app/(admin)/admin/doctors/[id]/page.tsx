import { DoctorDetailClient } from "./_components/DoctorDetailClient";

type DoctorDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DoctorDetailPage({ params }: DoctorDetailPageProps) {
  const { id } = await params;
  return <DoctorDetailClient id={Number(id)} />;
}
