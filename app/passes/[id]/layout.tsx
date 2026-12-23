import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/passes", { title: "بطاقة الدخول", description: "التحقق من بطاقة فعالية أو مؤتمر." });

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
