"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { useCampus } from "@/lib/campus-store";
import { useI18n } from "@/lib/i18n";

export default function CertificatePage() {
  const params = useParams<{ id: string }>();
  const raw = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = decodeURIComponent(raw || "");
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { certificates, ready } = useCampus();
  const certificate = certificates.find((item) => item.id === id) ?? null;

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "تحقق" : "Verification"}</p>
          <h1 className="display">{ar ? "حالة الشهادة" : "Certificate status"}</h1>
        </div>
        <p className="lede">{ar ? "الصفحة تعرض حالة الشهادة من غير البريد." : "This page shows the certificate status without the email."}</p>
      </header>
      {!ready && <PageSkeleton />}
      {ready && !certificate && <p className="note" role="status">{ar ? "لا توجد شهادة بهذا الرمز في هذا المتصفح." : "No certificate with this code is saved in this browser."}</p>}
      {ready && certificate && (
        <article className="cert">
          <p className="kicker">PSF-NNU · {certificate.year}</p>
          <h2 className="display">{certificate.title[lang]}</h2>
          <p>{certificate.name}</p>
          <p className="muted">{certificate.id}</p>
          <span className="chip">{certificate.revoked ? (ar ? "ملغاة" : "Revoked") : (ar ? "سارية" : "Valid")}</span>
          <p><button className="btn no-print" type="button" onClick={() => window.print()}>{ar ? "طباعة" : "Print"}</button></p>
        </article>
      )}
      <p><Link href="/certificates">{ar ? "تحقق من رمز آخر" : "Check another code"}</Link></p>
    </main>
  );
}
