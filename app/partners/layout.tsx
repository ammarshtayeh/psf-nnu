import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/partners");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
