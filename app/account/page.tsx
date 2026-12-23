"use client";

import Link from "next/link";
import { MemberGate, useAuth } from "@/lib/auth";
import { markDeskSeen, unreadCount } from "@/lib/desk-notify";
import { useAts } from "@/lib/ats-store";
import { cvReady } from "@/lib/cv";
import { useCv } from "@/lib/cv-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import { useSite } from "@/lib/store";
import { MemberQr } from "@/components/MemberQr";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { StatusTrack } from "@/components/StatusTrack";
import { useCampus } from "@/lib/campus-store";
import styles from "@/components/desk.module.css";
import { useEffect, useState } from "react";

const copy = {
  ar: {
    kicker: "لوحة العضو",
    title: "مساحتك بعد الدخول",
    lede: "البطاقة، طلبات التدريب، والخصومات في مكان واحد. البيانات محفوظة في هذا المتصفح إلى أن يُربط الخادم.",
    card: "بطاقة العضوية",
    noCard: "لا توجد بطاقة مرتبطة بهذا البريد بعد. أرسل طلب الانتساب من صفحة العضوية.",
    pending: "بانتظار الاعتماد",
    active: "سارية",
    apply: "طلب الانتساب",
    training: "طلبات التدريب",
    noTraining: "لم تقدّم على تدريب بعد.",
    openTraining: "دليل الصيدليات",
    discounts: "الخصومات",
    stores: "المحلات",
    voice: "رسائلك لصوت الطالب",
    noVoice: "لا توجد رسائل من هذا البريد.",
    openVoice: "اكتب ملاحظة",
    loading: "جارٍ فتح اللوحة…",
    pendingTrain: "قيد المراجعة",
    accepted: "مقبول",
    declined: "غير مقبول",
    voiceNew: "جديدة",
    voiceReview: "قيد المتابعة",
    voiceClosed: "مغلقة",
    notices: "إشعارات جديدة",
    noNotices: "لا توجد إشعارات جديدة.",
    print: "اطبع البطاقة",
    verify: "رمز التحقق",
  },
  en: {
    kicker: "Member desk",
    title: "Your space after sign-in",
    lede: "Your card, training requests, and discounts in one place. The data stays in this browser until a server is connected.",
    card: "Membership card",
    noCard: "No card is linked to this email yet. Send a membership application from the membership page.",
    pending: "Waiting for approval",
    active: "Active",
    apply: "Membership application",
    training: "Training requests",
    noTraining: "You have not applied for training yet.",
    openTraining: "Pharmacy directory",
    discounts: "Discounts",
    stores: "Stores",
    voice: "Your student-voice notes",
    noVoice: "There are no notes from this email.",
    openVoice: "Write a note",
    loading: "Opening the desk…",
    pendingTrain: "Under review",
    accepted: "Accepted",
    declined: "Not accepted",
    voiceNew: "New",
    voiceReview: "In follow-up",
    voiceClosed: "Closed",
    notices: "New notices",
    noNotices: "There are no new notices.",
    print: "Print the card",
    verify: "Verification code",
  },
};

export default function AccountPage() {
  return (
    <MemberGate>
      <AccountDesk />
    </MemberGate>
  );
}

function AccountDesk() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { session } = useAuth();
  const { members } = useOps();
  const { training, voice, events, ready } = useDesk();
  const { applications } = useAts();
  const { cvFor } = useCv();
  const { rows } = usePharmacyDirectory();
  const { site } = useSite();
  const campus = useCampus();
  const email = session?.email ?? "";
  const passes = campus.passes.filter((item) => item.email === email);
  const certificates = campus.certificates.filter((item) => item.email === email);
  const achievements = campus.achievements.filter((item) => item.email === email);
  const [achieveNote, setAchieveNote] = useState("");
  const card = members.find((item) => item.email === email) ?? null;
  const apps = training.filter((item) => item.email === email);
  const jobApps = applications.filter((item) => item.email === email && item.kind === "job");
  const cv = cvFor(email);
  const notes = voice.filter((item) => item.email === email);
  const trainLabel = { pending: t.pendingTrain, accepted: t.accepted, declined: t.declined };
  const voiceLabel = { new: t.voiceNew, review: t.voiceReview, closed: t.voiceClosed };
  const [notices, setNotices] = useState(0);

  useEffect(() => {
    if (!ready || !email) return;
    setNotices(unreadCount(email, training, voice));
    const timer = window.setTimeout(() => {
      markDeskSeen(email, training, voice);
      window.dispatchEvent(new Event("psf-desk-seen"));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [ready, email, training, voice]);

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.kicker}</p>
          <h1 className="display">{t.title}</h1>
        </div>
        <p className="lede">{t.lede}</p>
      </header>
      {!ready && <PageSkeleton />}
      {ready && (
        <div className={styles.stack}>
          <p className="note" role="status">{notices > 0 ? `${t.notices}: ${notices}` : t.noNotices}</p>
          <div className={styles.grid}>
            <article className={`${styles.card} print-card`}>
              <h2>{t.card}</h2>
              {card ? (
                <>
                  <span className={styles.status}>{card.status === "active" ? t.active : t.pending}</span>
                  <p>{card.name}</p>
                  <p className="muted">{card.track} · {card.year}</p>
                  <p className="muted">{t.verify}: {card.id}</p>
                  <MemberQr id={card.id} />
                  <StatusTrack
                    steps={lang === "ar" ? ["أُرسل", "قيد المراجعة", "سارية"] : ["Sent", "Under review", "Active"]}
                    current={card.status === "active" ? 2 : 1}
                  />
                  <p><Link href={`/verify/${card.id}`}>{lang === "ar" ? "صفحة التحقق" : "Verification page"}</Link></p>
                  <button className="btn no-print" type="button" onClick={() => window.print()}>{t.print}</button>
                </>
              ) : (
                <p className="muted">{t.noCard}</p>
              )}
              <p><Link href="/membership">{t.apply}</Link></p>
            </article>
            <article className={styles.card}>
              <h2>{t.discounts}</h2>
              <p className={styles.actions}>
                <Link className="btn" href="/discounts">{t.discounts}</Link>
                <Link className="btn gold" href="/stores">{t.stores}</Link>
              </p>
            </article>
          </div>

          <section className={styles.card}>
            <h2>{lang === "ar" ? "طلباتي" : "My applications"}</h2>
            <p className="muted">
              {cvReady(cv)
                ? (lang === "ar" ? `السيرة جاهزة: ${cv?.mode === "file" ? cv.fileName : cv?.fullName}` : `CV ready: ${cv?.mode === "file" ? cv.fileName : cv?.fullName}`)
                : (lang === "ar" ? "لا توجد سيرة محفوظة بعد." : "No CV is saved yet.")}
            </p>
            <p><Link href="/cv">{lang === "ar" ? "فتح السيرة الذاتية" : "Open the CV"}</Link></p>
            {apps.length === 0 && jobApps.length === 0 && <p className="muted">{lang === "ar" ? "لا توجد طلبات بعد." : "There are no applications yet."}</p>}
            {apps.map((item) => {
              const pharmacy = rows.find((row) => row.id === item.pharmacyId);
              return (
                <article key={item.id}>
                  <p>
                    <Link href={`/training/${item.pharmacyId}`}>{pharmacy?.name[lang] ?? item.pharmacyId}</Link>
                    {" · "}
                    <span className={styles.status}>{trainLabel[item.status]}</span>
                  </p>
                  <StatusTrack
                    steps={lang === "ar" ? ["أُرسل", "قيد المراجعة", "تم الرد"] : ["Sent", "Under review", "Answered"]}
                    current={item.status === "pending" ? 1 : 2}
                  />
                </article>
              );
            })}
            {jobApps.map((item) => (
              <article key={item.id}>
                <p>
                  <Link href={`${/تدريب|train/i.test(site.jobs.find((job) => job.id === item.targetId)?.kind ?? "") ? "/training/places" : "/training/jobs"}?open=${item.targetId}`}>{item.targetTitle}</Link>
                  {" · "}
                  <span className={styles.status}>
                    {item.status === "accepted"
                      ? (lang === "ar" ? "مقبول" : "Accepted")
                      : item.status === "declined"
                        ? (lang === "ar" ? "غير مقبول" : "Declined")
                        : item.status === "review"
                          ? (lang === "ar" ? "قيد المتابعة" : "Under review")
                          : (lang === "ar" ? "قيد المراجعة" : "Pending")}
                  </span>
                </p>
              </article>
            ))}
            <p><Link href="/training">{t.openTraining}</Link></p>
          </section>

          <section className={styles.card}>
            <h2>{t.voice}</h2>
            {notes.length === 0 && <p className="muted">{t.noVoice}</p>}
            {notes.map((item) => (
              <article key={item.id}>
                <strong>{item.subject}</strong>
                <p className="muted">{item.body}</p>
                <span className={styles.status}>{voiceLabel[item.status]}</span>
                <StatusTrack
                  steps={lang === "ar" ? ["أُرسل", "قيد المتابعة", "مغلقة"] : ["Sent", "In follow-up", "Closed"]}
                  current={item.status === "closed" ? 2 : item.status === "review" ? 1 : 0}
                />
                {item.reply && <p>{item.reply}</p>}
              </article>
            ))}
            <p><Link href="/voice">{t.openVoice}</Link></p>
          </section>

          <section className={styles.card}>
            <h2>{lang === "ar" ? "بطاقات الفعاليات والشهادات" : "Event passes and certificates"}</h2>
            {passes.length === 0 && certificates.length === 0 && <p className="muted">{lang === "ar" ? "لا توجد بطاقات أو شهادات مرتبطة بهذا البريد بعد." : "No passes or certificates are linked to this email yet."}</p>}
            {passes.map((item) => {
              const event = events.find((row) => row.id === item.eventId);
              return (
                <p key={item.id}>
                  <Link href={`/calendar/${item.eventId}`}>{event?.title[lang] ?? item.eventId}</Link>
                  {" · "}
                  {item.attended ? (lang === "ar" ? "حاضر" : "Attended") : (lang === "ar" ? "مسجّل" : "Registered")}
                </p>
              );
            })}
            {certificates.map((item) => (
              <p key={item.id}><Link href={`/certificates/${item.id}`}>{item.title[lang]}</Link> · {item.revoked ? (lang === "ar" ? "ملغاة" : "Revoked") : (lang === "ar" ? "سارية" : "Valid")}</p>
            ))}
          </section>

          <section className={styles.card}>
            <h2>{lang === "ar" ? "ملف الإنجاز" : "Achievement portfolio"}</h2>
            <p className="muted">{lang === "ar" ? "الإنجاز يظهر للعامة بعد اعتماد الإدارة. الطلب يُحفظ في هذا المتصفح." : "An achievement appears after the administration approves it. The request is saved in this browser."}</p>
            {achievements.length === 0 && <p className="muted">{lang === "ar" ? "لا توجد إنجازات مسجّلة بعد." : "No achievements are recorded yet."}</p>}
            {achievements.map((item) => (
              <p key={item.id}>{item.title[lang]} · {item.status === "approved" ? (lang === "ar" ? "معتمد" : "Approved") : (lang === "ar" ? "بانتظار الاعتماد" : "Waiting for approval")}</p>
            ))}
            <form className="form" onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const saved = campus.submitAchievement({
                email,
                title: { ar: String(data.get("titleAr") || ""), en: String(data.get("titleEn") || "") },
                kind: "activity",
              });
              setAchieveNote(saved ? (lang === "ar" ? "أُرسل الإنجاز للاعتماد." : "The achievement was sent for approval.") : (lang === "ar" ? "اكتب العنوان بالعربية والإنجليزية." : "Write the title in Arabic and English."));
              if (saved) event.currentTarget.reset();
            }}>
              <input name="titleAr" required maxLength={120} placeholder={lang === "ar" ? "الإنجاز بالعربية" : "Achievement in Arabic"} />
              <input name="titleEn" required maxLength={120} placeholder={lang === "ar" ? "الإنجاز بالإنجليزية" : "Achievement in English"} />
              <button className="btn" type="submit">{lang === "ar" ? "إرسال للاعتماد" : "Send for approval"}</button>
            </form>
            {achieveNote && <p className="note" role="status">{achieveNote}</p>}
          </section>
        </div>
      )}
    </main>
  );
}
