import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/training/jobs");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
