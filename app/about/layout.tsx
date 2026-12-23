import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/about");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
