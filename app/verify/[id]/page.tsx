"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Logo } from "@/components/Logo";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";

export default function VerifyPage() {
  const params = useParams<{ id: string }>();
  const raw = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = decodeURIComponent(raw || "").replace(/^PSF-MEMBER:/, "");
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { members, ready } = useOps();
  const card = members.find((item) => item.id === id) ?? null;

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "تحقق" : "Verification"}</p>
          <h1 className="display">{ar ? "حالة بطاقة العضوية" : "Membership card status"}</h1>
        </div>
        <p className="lede">{ar ? "الصفحة تعرض حالة البطاقة فقط، من غير البريد أو بيانات إضافية." : "This page shows the card status only, without the email or extra details."}</p>
      </header>
      {!ready && <PageSkeleton />}
      {ready && !card && <p className="note" role="status">{ar ? "لا توجد بطاقة بهذا الرمز في هذا المتصفح." : "No card with this code is saved in this browser."}</p>}
      {ready && card && (
        <article className="pass">
          <Logo />
          <div>
            <span className="chip">{card.status === "active" ? (ar ? "سارية" : "Active") : ar ? "بانتظار الاعتماد" : "Waiting for approval"}</span>
            <h2>{card.name}</h2>
            <p className="muted">{card.track} · {card.year}</p>
            <p className="muted">{card.id}</p>
          </div>
        </article>
      )}
      <p><Link href="/membership">{ar ? "صفحة العضوية" : "Membership page"}</Link></p>
    </main>
  );
}
