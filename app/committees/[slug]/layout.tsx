import { committeesSeed } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = committeesSeed().find((committee) => committee.slug === slug);
  return pageMeta(`/committees/${slug}`, item
    ? { title: item.name, description: item.summary }
    : { title: "لجنة", description: "صفحة لجنة في اتحاد طلاب الصيدلة." });
}

export default function CommitteeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
