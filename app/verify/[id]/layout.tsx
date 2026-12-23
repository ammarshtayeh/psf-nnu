import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/verify", { title: "تحقق من البطاقة", description: "التحقق من حالة بطاقة العضوية." });

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
