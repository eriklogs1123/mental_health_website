import { DoctorEditClient } from "./_components/DoctorEditClient";

type DoctorEditPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DoctorEditPage({ params }: DoctorEditPageProps) {
  const { id } = await params;
  return <DoctorEditClient id={Number(id)} />;
}
