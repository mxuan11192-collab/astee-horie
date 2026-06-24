import { NewsDetailView } from "@/components/news/NewsDetailView";
import { news } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  return <NewsDetailView slug={slug} />;
}
