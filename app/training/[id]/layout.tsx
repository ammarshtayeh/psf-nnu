import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/training", { title: "صيدلية", description: "ملف صيدلية في دليل التدريب." });

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
