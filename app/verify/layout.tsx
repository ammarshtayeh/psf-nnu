import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/verify");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
