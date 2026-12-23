import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/conference");

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
