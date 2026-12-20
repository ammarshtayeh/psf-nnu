import { PageSkeleton } from "@/components/SiteSkeleton";

export default function Loading() {
  return (
    <main className="shell page">
      <div className="skel skel-hero" />
      <PageSkeleton />
    </main>
  );
}
