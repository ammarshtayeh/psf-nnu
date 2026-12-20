"use client";

import { FormEvent, useState } from "react";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import type { CalendarEvent, EventKind, LibraryItem, MaterialKind, VoiceStatus } from "@/lib/desk";
import styles from "./desk.module.css";

const copy = {
  ar: {
    training: "طلبات التدريب",
    trainingHint: "راجع طلبات المنتسبين. القبول هنا معاينة داخل الموقع، وليس موافقة الصيدلية.",
    emptyTraining: "لا توجد طلبات تدريب.",
    accept: "قبول",
    decline: "رفض",
    pending: "قيد المراجعة",
    accepted: "مقبول",
    declined: "غير مقبول",
    voice: "صوت الطالب",
    voiceHint: "الرسائل محفوظة في هذا المتصفح. اكتب رداً وحدّد حالة المتابعة.",
    emptyVoice: "لا توجد رسائل.",
    reply: "الرد",
    save: "حفظ",
    new: "جديدة",
    review: "قيد المتابعة",
    closed: "مغلقة",
    calendar: "تقويم الأنشطة",
    calendarHint: "المواعيد الظاهرة للطلبة. استخدم تواريخ تجريبية ما لم يُعتمد البرنامج.",
    library: "مكتبة المواد",
    libraryHint: "أضف برنامجاً أو ملخصاً أو مدخل صور. الرابط يكون صفحة داخل الموقع.",
    titleAr: "العنوان بالعربية",
    titleEn: "العنوان بالإنجليزية",
    placeAr: "المكان بالعربية",
    placeEn: "المكان بالإنجليزية",
    detailAr: "التفاصيل بالعربية",
    detailEn: "التفاصيل بالإنجليزية",
    summaryAr: "الملخص بالعربية",
    summaryEn: "الملخص بالإنجليزية",
    date: "التاريخ",
    time: "الوقت",
    kind: "النوع",
    href: "رابط الصفحة",
    image: "مسار الصورة",
    add: "إضافة",
    remove: "حذف",
    invalid: "تعذّر الحفظ. أكمل الحقلين العربي والإنجليزي.",
    lecture: "محاضرة",
    workshop: "ورشة",
    activity: "نشاط",
    conference: "مؤتمر",
    program: "برنامج",
    summary: "ملخص",
    photos: "صور",
    reviewKind: "مراجعة",
    researchKind: "بحث طلابي",
  },
  en: {
    training: "Training requests",
    trainingHint: "Review member requests. Acceptance here is a site preview, not the pharmacy’s approval.",
    emptyTraining: "There are no training requests.",
    accept: "Accept",
    decline: "Decline",
    pending: "Under review",
    accepted: "Accepted",
    declined: "Not accepted",
    voice: "Student voice",
    voiceHint: "Notes are saved in this browser. Write a reply and set the follow-up status.",
    emptyVoice: "There are no notes.",
    reply: "Reply",
    save: "Save",
    new: "New",
    review: "In follow-up",
    closed: "Closed",
    calendar: "Activity calendar",
    calendarHint: "Dates shown to students. Use sample dates unless the program is approved.",
    library: "Materials library",
    libraryHint: "Add a program, a summary, or a photo entry. The link should be a page on this site.",
    titleAr: "Arabic title",
    titleEn: "English title",
    placeAr: "Arabic place",
    placeEn: "English place",
    detailAr: "Arabic details",
    detailEn: "English details",
    summaryAr: "Arabic summary",
    summaryEn: "English summary",
    date: "Date",
    time: "Time",
    kind: "Kind",
    href: "Page link",
    image: "Image path",
    add: "Add",
    remove: "Delete",
    invalid: "The item was not saved. Fill in both Arabic and English.",
    lecture: "Lecture",
    workshop: "Workshop",
    activity: "Activity",
    conference: "Conference",
    program: "Program",
    summary: "Summary",
    photos: "Photos",
    reviewKind: "Review",
    researchKind: "Student research",
  },
};

export function TrainingDesk() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { training, setTrainingStatus } = useDesk();
  const { rows } = usePharmacyDirectory();
  const labels = { pending: t.pending, accepted: t.accepted, declined: t.declined };
  return (
    <div className="editor">
      <h1 className="display">{t.training}</h1>
      <p className="muted">{t.trainingHint}</p>
      {training.length === 0 && <p className="note">{t.emptyTraining}</p>}
      {training.map((item) => {
        const pharmacy = rows.find((row) => row.id === item.pharmacyId);
        return (
          <article key={item.id} className="editor-card">
            <strong>{item.name}</strong>
            <p className="muted">{item.email} · {pharmacy?.name[lang] ?? item.pharmacyId}</p>
            {item.note && <p>{item.note}</p>}
            <p>{labels[item.status]}</p>
            {item.status === "pending" && (
              <p className={styles.actions}>
                <button className="btn" type="button" onClick={() => setTrainingStatus(item.id, "accepted")}>{t.accept}</button>
                <button className="btn gold" type="button" onClick={() => setTrainingStatus(item.id, "declined")}>{t.decline}</button>
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function VoiceDesk() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { voice, updateVoice } = useDesk();
  return (
    <div className="editor">
      <h1 className="display">{t.voice}</h1>
      <p className="muted">{t.voiceHint}</p>
      {voice.length === 0 && <p className="note">{t.emptyVoice}</p>}
      {voice.map((item) => (
        <VoiceCard key={item.id} id={item.id} email={item.email} subject={item.subject} body={item.body} status={item.status} reply={item.reply} onSave={updateVoice} labels={t} />
      ))}
    </div>
  );
}

function VoiceCard({ id, email, subject, body, status, reply, onSave, labels }: {
  id: string;
  email: string;
  subject: string;
  body: string;
  status: VoiceStatus;
  reply: string;
  onSave: (id: string, status: VoiceStatus, reply: string) => void;
  labels: (typeof copy)["ar"];
}) {
  const [nextStatus, setNextStatus] = useState<VoiceStatus>(status);
  const [nextReply, setNextReply] = useState(reply);
  return (
    <article className="editor-card">
      <strong>{subject}</strong>
      <p className="muted">{email}</p>
      <p>{body}</p>
      <label>
        {labels.reply}
        <textarea value={nextReply} onChange={(event) => setNextReply(event.target.value)} maxLength={600} />
      </label>
      <label>
        <select value={nextStatus} onChange={(event) => setNextStatus(event.target.value as VoiceStatus)}>
          <option value="new">{labels.new}</option>
          <option value="review">{labels.review}</option>
          <option value="closed">{labels.closed}</option>
        </select>
      </label>
      <button className="btn" type="button" onClick={() => onSave(id, nextStatus, nextReply)}>{labels.save}</button>
    </article>
  );
}

export function ContactDesk() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { contact, updateContact } = useDesk();
  return (
    <div className="editor">
      <h1 className="display">{lang === "ar" ? "رسائل التواصل" : "Contact messages"}</h1>
      <p className="muted">{lang === "ar" ? "الرسائل محفوظة في هذا المتصفح. اكتب رداً وحدّد حالة المتابعة." : "Messages are saved in this browser. Write a reply and set the follow-up status."}</p>
      {contact.length === 0 && <p className="note">{lang === "ar" ? "لا توجد رسائل تواصل." : "There are no contact messages."}</p>}
      {contact.map((item) => (
        <VoiceCard key={item.id} id={item.id} email={`${item.name} · ${item.email}`} subject={item.topic} body={item.body} status={item.status} reply={item.reply} onSave={updateContact} labels={t} />
      ))}
    </div>
  );
}

export function CalendarDesk() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { events, saveEvent, removeEvent } = useDesk();
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const row: CalendarEvent = {
      id: `ev-${Date.now()}`,
      date: String(data.get("date") || ""),
      time: String(data.get("time") || ""),
      kind: String(data.get("kind") || "lecture") as EventKind,
      title: { ar: String(data.get("titleAr") || ""), en: String(data.get("titleEn") || "") },
      place: { ar: String(data.get("placeAr") || ""), en: String(data.get("placeEn") || "") },
      detail: { ar: String(data.get("detailAr") || ""), en: String(data.get("detailEn") || "") },
    };
    if (!saveEvent(row)) {
      setError(t.invalid);
      return;
    }
    setError("");
    event.currentTarget.reset();
  }

  return (
    <div className="editor">
      <h1 className="display">{t.calendar}</h1>
      <p className="muted">{t.calendarHint}</p>
      <form className="form" onSubmit={submit}>
        <input name="date" type="date" required />
        <input name="time" type="time" required />
        <select name="kind" defaultValue="lecture">
          <option value="lecture">{t.lecture}</option>
          <option value="workshop">{t.workshop}</option>
          <option value="activity">{t.activity}</option>
          <option value="conference">{t.conference}</option>
        </select>
        <input name="titleAr" required placeholder={t.titleAr} />
        <input name="titleEn" required placeholder={t.titleEn} />
        <input name="placeAr" required placeholder={t.placeAr} />
        <input name="placeEn" required placeholder={t.placeEn} />
        <input name="detailAr" required placeholder={t.detailAr} />
        <input name="detailEn" required placeholder={t.detailEn} />
        <button className="btn" type="submit">{t.add}</button>
        {error && <p className="note">{error}</p>}
      </form>
      {events.map((item) => (
        <article key={item.id} className="editor-card">
          <strong>{item.title[lang]}</strong>
          <p className="muted">{item.date} · {item.time} · {item.place[lang]}</p>
          <button className="btn gold" type="button" onClick={() => removeEvent(item.id)}>{t.remove}</button>
        </article>
      ))}
    </div>
  );
}

export function LibraryDesk() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { library, saveMaterial, removeMaterial } = useDesk();
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const row: LibraryItem = {
      id: `lib-${Date.now()}`,
      date: String(data.get("date") || ""),
      kind: String(data.get("kind") || "summary") as MaterialKind,
      title: { ar: String(data.get("titleAr") || ""), en: String(data.get("titleEn") || "") },
      summary: { ar: String(data.get("summaryAr") || ""), en: String(data.get("summaryEn") || "") },
      href: String(data.get("href") || ""),
      image: String(data.get("image") || ""),
    };
    if (!saveMaterial(row)) {
      setError(t.invalid);
      return;
    }
    setError("");
    event.currentTarget.reset();
  }

  return (
    <div className="editor">
      <h1 className="display">{t.library}</h1>
      <p className="muted">{t.libraryHint}</p>
      <form className="form" onSubmit={submit}>
        <input name="date" type="date" required />
        <select name="kind" defaultValue="summary">
          <option value="program">{t.program}</option>
          <option value="summary">{t.summary}</option>
          <option value="photos">{t.photos}</option>
          <option value="review">{t.reviewKind}</option>
          <option value="research">{t.researchKind}</option>
        </select>
        <input name="titleAr" required placeholder={t.titleAr} />
        <input name="titleEn" required placeholder={t.titleEn} />
        <input name="summaryAr" required placeholder={t.summaryAr} />
        <input name="summaryEn" required placeholder={t.summaryEn} />
        <input name="href" required placeholder={t.href} defaultValue="/conference" />
        <input name="image" required placeholder={t.image} defaultValue="/hero-conference.jpg" />
        <button className="btn" type="submit">{t.add}</button>
        {error && <p className="note">{error}</p>}
      </form>
      {library.map((item) => (
        <article key={item.id} className="editor-card">
          <strong>{item.title[lang]}</strong>
          <p className="muted">{item.date} · {item.href}</p>
          <button className="btn gold" type="button" onClick={() => removeMaterial(item.id)}>{t.remove}</button>
        </article>
      ))}
    </div>
  );
}
