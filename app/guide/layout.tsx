import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/guide");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
