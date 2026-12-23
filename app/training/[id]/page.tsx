"use client";

import { FormEvent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { PrivacyNote } from "@/components/PrivacyNote";
import { useAuth } from "@/lib/auth";
import { cvReady } from "@/lib/cv";
import { useCv } from "@/lib/cv-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { mapDestination } from "@/lib/pharmacy-directory";

const PlaceMap = dynamic(() => import("@/components/PlaceMap").then((mod) => mod.PlaceMap), { ssr: false });
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import styles from "../training.module.css";

const copy = {
  ar: {
    back: "العودة إلى دليل الصيدليات",
    about: "عن الصيدلية",
    address: "العنوان",
    training: "حالة التدريب",
    trainingYes: "تستقبل تدريباً",
    trainingNo: "لا تستقبل تدريباً حالياً",
    statusNote: "هذه الحالة يضبطها مسؤول الموقع من لوحة الإدارة. هي ليست إعلاناً رسمياً من الصيدلية، والاستفسار يتم مباشرة مع الجهة.",
    showMap: "أظهر الموقع على الخريطة",
    hideMap: "أخفِ الخريطة",
    location: "خريطة موقع",
    openMap: "افتح في خرائط الجهاز",
    source: "مصدر الإحداثيات",
    missing: "هذه الصيدلية غير موجودة في الدليل الحالي.",
    loading: "جارٍ فتح البروفايل…",
    applyTitle: "طلب تدريب",
    applyNote: "الطلب يصل لمسؤول الموقع للمراجعة. هذه معاينة، والقبول النهائي يتم مع الجهة بعد موافقة الاتحاد.",
    name: "الاسم الكامل",
    note: "ملاحظة قصيرة",
    send: "إرسال طلب التدريب",
    login: "سجّل الدخول كمنتسب لتقديم طلب تدريب.",
    needCv: "أنشئ سيرتك أو أرفق ملفاً قبل تقديم طلب التدريب.",
    closed: "هذه الصيدلية لا تستقبل طلبات تدريب حالياً.",
    saved: "تم حفظ الطلب. تقدر تتابع حالته من لوحة العضو.",
    duplicate: "عندك طلب قائم على هذه الصيدلية.",
    invalid: "تعذّر حفظ الطلب. تحقّق من الاسم.",
    pending: "طلبك قيد المراجعة.",
    accepted: "طلبك مقبول في هذه المعاينة.",
    declined: "الطلب السابق غير مقبول. يمكنك التقديم مرة أخرى.",
  },
  en: {
    back: "Back to the pharmacy directory",
    about: "About the pharmacy",
    address: "Address",
    training: "Training status",
    trainingYes: "Accepting trainees",
    trainingNo: "Not accepting trainees",
    statusNote: "The site administrator sets this status from the dashboard. It is not an official notice from the pharmacy; enquire with the pharmacy directly.",
    showMap: "Show the location on the map",
    hideMap: "Hide the map",
    location: "Map of",
    openMap: "Open in device maps",
    source: "Coordinate source",
    missing: "This pharmacy is not in the current directory.",
    loading: "Opening profile…",
    applyTitle: "Training request",
    applyNote: "The request reaches the site administrator for review. This is a preview; final acceptance stays with the host after federation approval.",
    name: "Full name",
    note: "Short note",
    send: "Send the training request",
    login: "Sign in as a member to send a training request.",
    needCv: "Build a CV or attach a file before sending a training request.",
    closed: "This pharmacy is not accepting training requests right now.",
    saved: "The request was saved. You can follow its status from the member desk.",
    duplicate: "You already have an open request for this pharmacy.",
    invalid: "The request was not saved. Check the name.",
    pending: "Your request is under review.",
    accepted: "Your request is accepted in this preview.",
    declined: "The previous request was not accepted. You can apply again.",
  },
};

export default function PharmacyProfilePage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { lang } = useI18n();
  const t = copy[lang];
  const { rows, ready } = usePharmacyDirectory();
  const { session } = useAuth();
  const { cvFor } = useCv();
  const { training, applyTraining } = useDesk();
  const cv = session ? cvFor(session.email) : undefined;
  const pharmacy = rows.find((item) => item.id === id);
  const [mapOpen, setMapOpen] = useState(false);
  const [device, setDevice] = useState<"apple" | "android" | "browser">("browser");
  const [applyStatus, setApplyStatus] = useState("");
  const mine = session ? training.find((item) => item.email === session.email && item.pharmacyId === id && item.status !== "declined") : undefined;

  function submitApply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session || !pharmacy || !cvReady(cv)) return;
    const data = new FormData(event.currentTarget);
    const result = applyTraining({
      pharmacyId: pharmacy.id,
      email: session.email,
      name: String(data.get("name") || ""),
      note: String(data.get("note") || ""),
    });
    setApplyStatus(result === "saved" ? t.saved : result === "duplicate" ? t.duplicate : t.invalid);
  }

  useEffect(() => {
    const apple = /iPhone|iPad|iPod/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setDevice(apple ? "apple" : /Android/i.test(navigator.userAgent) ? "android" : "browser");
  }, []);

  return (
    <main className="shell page">
      <p><Link className={styles.source} href="/training/places#pharmacy-directory">{t.back}</Link></p>
      {!ready && <PageSkeleton />}
      {ready && !pharmacy && <p className="note" role="status">{t.missing}</p>}
      {pharmacy && (
        <article className={styles.profile}>
          <header>
            <p className="kicker">{t.about}</p>
            <h1 className="display">{pharmacy.name[lang]}</h1>
          </header>
          <img className={styles.profileMedia} src={pharmacy.image} alt="" />
          <span className={pharmacy.acceptsTraining ? styles.trainingYes : styles.trainingNo}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              {pharmacy.acceptsTraining ? <path d="m8.5 12.2 2.3 2.3 4.7-5" /> : <path d="M8 12h8" />}
            </svg>
            {pharmacy.acceptsTraining ? t.trainingYes : t.trainingNo}
          </span>
          <p className="muted">{t.statusNote}</p>
          <dl className={styles.facts}>
            <div>
              <dt>{t.about}</dt>
              <dd>{pharmacy.about[lang] || "—"}</dd>
            </div>
            <div>
              <dt>{t.address}</dt>
              <dd>{pharmacy.address[lang]}</dd>
            </div>
            <div>
              <dt>{t.training}</dt>
              <dd>{pharmacy.acceptsTraining ? t.trainingYes : t.trainingNo}</dd>
            </div>
          </dl>
          <section>
            <h2>{t.applyTitle}</h2>
            <p className="muted">{t.applyNote}</p>
            {!pharmacy.acceptsTraining && <p className="note">{t.closed}</p>}
            {pharmacy.acceptsTraining && !session && <p><Link href="/login">{t.login}</Link></p>}
            {pharmacy.acceptsTraining && session?.role === "member" && !cvReady(cv) && <p><Link href="/cv">{t.needCv}</Link></p>}
            {pharmacy.acceptsTraining && session?.role === "member" && mine && (
              <p className="note">{mine.status === "accepted" ? t.accepted : t.pending}</p>
            )}
            {pharmacy.acceptsTraining && session?.role === "member" && cvReady(cv) && !mine && (
              <form className="form" onSubmit={submitApply}>
                <input name="name" required maxLength={80} placeholder={t.name} />
                <textarea name="note" maxLength={400} placeholder={t.note} />
                <button className="btn" type="submit">{t.send}</button>
              </form>
            )}
            {applyStatus && <p className="note" role="status">{applyStatus}</p>}
            {pharmacy.acceptsTraining && session?.role === "member" && <PrivacyNote />}
            {pharmacy.acceptsTraining && training.some((item) => item.pharmacyId === id && item.email === session?.email && item.status === "declined") && !mine && (
              <p className="muted">{t.declined}</p>
            )}
          </section>
          <button className="btn gold" type="button" aria-expanded={mapOpen} onClick={() => setMapOpen((open) => !open)}>
            {mapOpen ? t.hideMap : t.showMap}
          </button>
          {mapOpen && (
            <div className={styles.mapPanel}>
              <PlaceMap lat={pharmacy.lat} lon={pharmacy.lon} label={`${t.location} ${pharmacy.name[lang]}`} lang={lang} />
              <div className={styles.mapActions}>
                <a className="btn gold" href={mapDestination(pharmacy, lang, device)} target="_blank" rel="noopener noreferrer">{t.openMap}</a>
                <a className={styles.source} href={pharmacy.source} target="_blank" rel="noopener noreferrer">{t.source}</a>
              </div>
            </div>
          )}
        </article>
      )}
    </main>
  );
}
