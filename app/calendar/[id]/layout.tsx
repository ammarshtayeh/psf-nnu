import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/calendar", { title: "فعالية", description: "تفاصيل فعالية في تقويم الاتحاد." });

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
