import { demoNews } from "@/lib/demo-content";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = demoNews[id];
  return pageMeta(`/news/${id}`, item
    ? { title: item.title.ar, description: item.body.ar }
    : { title: "خبر", description: "خبر من اتحاد طلاب الصيدلة." });
}

export default function NewsArticleLayout({ children }: { children: React.ReactNode }) {
  return children;
}
