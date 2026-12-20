import { Logo } from "@/components/Logo";

export function SiteSkeleton() {
  return (
    <div className="site-skeleton" aria-busy="true" aria-live="polite">
      <span className="sr-only">جارٍ تجهيز الموقع</span>
      <div className="skel-util" />
      <div className="shell skel-head">
        <Logo />
        <span className="skel skel-brand" />
        <span className="skel skel-pill" />
      </div>
      <div className="shell skel-nav" aria-hidden="true">
        <span className="skel skel-chip" />
        <span className="skel skel-chip" />
        <span className="skel skel-chip" />
        <span className="skel skel-chip" />
        <span className="skel skel-chip" />
      </div>
      <div className="shell skel-page">
        <div className="skel skel-hero" />
        <div className="skel-grid">
          <div className="skel skel-card" />
          <div className="skel skel-card" />
          <div className="skel skel-card" />
        </div>
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="page-skeleton" aria-busy="true" aria-live="polite">
      <span className="sr-only">جارٍ التحميل</span>
      <div className="skel skel-line wide" />
      <div className="skel skel-card" />
      <div className="skel skel-card" />
      <div className="skel skel-card short" />
    </div>
  );
}
