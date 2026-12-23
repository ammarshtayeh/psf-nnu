import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/news/archive");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
