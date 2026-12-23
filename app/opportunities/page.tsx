import { redirect } from "next/navigation";

export default async function OpportunitiesPage({ searchParams }: { searchParams: Promise<{ open?: string }> }) {
  const params = await searchParams;
  redirect(params.open ? `/training?open=${encodeURIComponent(params.open)}` : "/training");
}
