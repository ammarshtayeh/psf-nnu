import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/certificates", { title: "شهادة", description: "التحقق من شهادة حضور صادرة عن الاتحاد." });

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
