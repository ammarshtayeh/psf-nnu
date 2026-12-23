import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/pharmacy/join");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
