import { CrisisAlertEditClient } from "./_components/CrisisAlertEditClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function CrisisAlertEditPage({ params }: PageProps) {
  const { id } = await params;
  return <CrisisAlertEditClient id={Number(id)} />;
}
