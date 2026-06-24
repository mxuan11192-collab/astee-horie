import { CareerDetailView } from "@/components/careers/CareerDetailView";
import { careers } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return careers.map((c) => ({ slug: c.slug }));
}

export default async function CareerDetailPage({ params }: Props) {
  const { slug } = await params;
  return <CareerDetailView slug={slug} />;
}
