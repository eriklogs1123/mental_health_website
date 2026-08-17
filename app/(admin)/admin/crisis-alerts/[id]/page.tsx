import { CrisisAlertDetailClient } from "./_components/CrisisAlertDetailClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function CrisisAlertDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <CrisisAlertDetailClient id={Number(id)} />;
}
