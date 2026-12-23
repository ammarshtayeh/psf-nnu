"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { unreadCount } from "@/lib/desk-notify";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";

export function TodayPanel() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { session, ready } = useAuth();
  const { members } = useOps();
  const { events, training, voice, ready: deskReady } = useDesk();
  const { rows } = usePharmacyDirectory();
  if (!ready || session?.role !== "member" || !deskReady) return null;

  const email = session.email;
  const card = members.find((item) => item.email === email) ?? null;
  const next = [...events].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))[0];
  const app = training.filter((item) => item.email === email).at(-1);
  const pharmacy = app ? rows.find((row) => row.id === app.pharmacyId) : null;
  const notices = unreadCount(email, training, voice);
  const train = { pending: ar ? "قيد المراجعة" : "Under review", accepted: ar ? "مقبول" : "Accepted", declined: ar ? "غير مقبول" : "Not accepted" };

  return (
    <section className="today-panel" aria-label={ar ? "يومك" : "Your day"}>
      <div className="frame">
        <header className="journal-head">
          <div>
            <p className="eyebrow">{ar ? "بعد الدخول" : "After sign-in"}</p>
            <h2>{ar ? "يومك في الاتحاد" : "Your day in the federation"}</h2>
          </div>
          <Link href="/account">{ar ? "لوحة العضو" : "Member desk"}</Link>
        </header>
        <div className="today-grid">
          <article>
            <small>{ar ? "أقرب موعد" : "Next date"}</small>
            <strong>{next ? next.title[lang] : ar ? "لا يوجد موعد قادم" : "No upcoming date"}</strong>
            <span>{next ? `${next.date} · ${next.time}` : ar ? "التقويم فارغ حالياً" : "The calendar is empty"}</span>
            <Link href="/calendar">{ar ? "التقويم" : "Calendar"}</Link>
          </article>
          <article>
            <small>{ar ? "طلب التدريب" : "Training request"}</small>
            <strong>{app ? (pharmacy?.name[lang] ?? app.pharmacyId) : ar ? "لا يوجد طلب" : "No request yet"}</strong>
            <span>{app ? train[app.status] : ar ? "قدّم من دليل الصيدليات" : "Apply from the pharmacy directory"}</span>
            <Link href="/training/places">{ar ? "دليل الصيدليات" : "Pharmacy directory"}</Link>
          </article>
          <article>
            <small>{ar ? "البطاقة" : "Card"}</small>
            <strong>{card ? (card.status === "active" ? (ar ? "سارية" : "Active") : ar ? "بانتظار الاعتماد" : "Waiting for approval") : ar ? "لا توجد بطاقة" : "No card yet"}</strong>
            <span>{notices ? (ar ? `إشعارات جديدة: ${notices}` : `New notices: ${notices}`) : ar ? "لا توجد إشعارات جديدة" : "No new notices"}</span>
            <Link href="/account">{ar ? "افتح اللوحة" : "Open the desk"}</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
