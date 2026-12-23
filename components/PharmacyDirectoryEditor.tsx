"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { pharmacyPlaceholder, validPharmacy, type Pharmacy } from "@/lib/pharmacy-directory";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import styles from "./showcase-admin.module.css";

const copy = {
  ar: {
    title: "بروفايلات الصيدليات",
    hint: "كل صيدلية تُضاف هنا تصبح صفحة بروفايل في دليل التدريب. احذفها لتختفي الصفحة. حدّد إن كانت تستقبل تدريباً، واكتب نبذة باللغتين. الحفظ في هذا المتصفح.",
    aboutAr: "نبذة بالعربية", aboutEn: "نبذة بالإنجليزية",
    training: "تستقبل تدريباً",
    trainingOff: "لا تستقبل تدريباً",
    view: "عرض الصفحة",
    add: "إضافة صيدلية", edit: "تعديل", remove: "حذف", cancel: "إلغاء", save: "حفظ",
    editing: "تعديل بيانات الصيدلية", nameAr: "الاسم بالعربية", nameEn: "الاسم بالإنجليزية",
    addressAr: "العنوان بالعربية", addressEn: "العنوان بالإنجليزية", cityAr: "المدينة بالعربية", cityEn: "المدينة بالإنجليزية", lat: "خط العرض",
    lon: "خط الطول", source: "رابط مصدر الموقع (HTTPS)", image: "رابط صورة الصيدلية", empty: "لا توجد صيدليات في الدليل.",
    loading: "جارٍ تحميل الدليل…", error: "لم يُحفظ التغيير. تحقّق من البيانات وإتاحة التخزين في المتصفح.",
    saved: "تم حفظ الصيدلية.", removed: "تم حذف الصيدلية.", confirm: "هل تريد حذف هذه الصيدلية من الدليل؟",
  },
  en: {
    title: "Pharmacy profiles",
    hint: "Each pharmacy added here becomes a profile page in the training directory. Delete it to remove the page. Set whether it accepts trainees, and write a short description in both languages. Changes are saved in this browser.",
    aboutAr: "Arabic description", aboutEn: "English description",
    training: "Accepting trainees",
    trainingOff: "Not accepting trainees",
    view: "View page",
    add: "Add pharmacy", edit: "Edit", remove: "Delete", cancel: "Cancel", save: "Save",
    editing: "Edit pharmacy details", nameAr: "Arabic name", nameEn: "English name",
    addressAr: "Arabic address", addressEn: "English address", cityAr: "Arabic city", cityEn: "English city", lat: "Latitude",
    lon: "Longitude", source: "Location source URL (HTTPS)", image: "Pharmacy image URL", empty: "The directory is empty.",
    loading: "Loading directory…", error: "The change was not saved. Check the fields and browser storage.",
    saved: "Pharmacy saved.", removed: "Pharmacy deleted.", confirm: "Delete this pharmacy from the directory?",
  },
};

export default function PharmacyDirectoryEditor() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { rows, ready, update } = usePharmacyDirectory();
  const [form, setForm] = useState<"new" | Pharmacy | null>(null);
  const [status, setStatus] = useState<"saved" | "removed" | "error" | null>(null);
  const firstInput = useRef<HTMLInputElement>(null);
  const original = form && form !== "new" ? form : null;

  useEffect(() => {
    if (form) firstInput.current?.focus();
  }, [form]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const next: Pharmacy = {
      id: original?.id ?? (globalThis.crypto?.randomUUID?.() || `pharmacy-${Date.now()}-${Math.random().toString(36).slice(2)}`),
      name: { ar: field("nameAr"), en: field("nameEn") },
      address: { ar: field("addressAr"), en: field("addressEn") },
      about: { ar: field("aboutAr"), en: field("aboutEn") },
      city: { ar: field("cityAr"), en: field("cityEn") },
      acceptsTraining: data.get("acceptsTraining") === "on",
      image: field("image") || original?.image || pharmacyPlaceholder,
      lat: field("lat") ? Number(field("lat")) : NaN,
      lon: field("lon") ? Number(field("lon")) : NaN,
      source: field("source"),
    };
    if (!validPharmacy(next) || !update((current) => original
      ? current.map((item) => item.id === original.id ? next : item)
      : [...current, next])) {
      setStatus("error");
      return;
    }
    setForm(null);
    setStatus("saved");
  }

  return (
    <section className="editor" aria-labelledby="pharmacy-editor-title">
      <h2 id="pharmacy-editor-title">{t.title}</h2>
      <p className="muted">{t.hint}</p>
      {!ready && <p className="note">{t.loading}</p>}
      {ready && !form && <div><button className="btn gold" type="button" onClick={() => { setForm("new"); setStatus(null); }}>{t.add}</button></div>}
      {form && (
        <form className={`editor-card ${styles.form}`} key={original?.id ?? "new"} onSubmit={submit}>
          <h3>{original ? t.editing : t.add}</h3>
          <div className={styles.pair}>
            <label>{t.nameAr}<input ref={firstInput} name="nameAr" lang="ar" dir="rtl" defaultValue={original?.name.ar} maxLength={150} required /></label>
            <label>{t.nameEn}<input name="nameEn" lang="en" dir="ltr" defaultValue={original?.name.en} maxLength={150} required /></label>
          </div>
          <div className={styles.pair}>
            <label>{t.addressAr}<input name="addressAr" lang="ar" dir="rtl" defaultValue={original?.address.ar} maxLength={240} required /></label>
            <label>{t.addressEn}<input name="addressEn" lang="en" dir="ltr" defaultValue={original?.address.en} maxLength={240} required /></label>
          </div>
          <div className={styles.pair}>
            <label>{t.cityAr}<input name="cityAr" lang="ar" dir="rtl" defaultValue={original?.city.ar} maxLength={80} required /></label>
            <label>{t.cityEn}<input name="cityEn" lang="en" dir="ltr" defaultValue={original?.city.en} maxLength={80} required /></label>
          </div>
          <div className={styles.pair}>
            <label>{t.aboutAr}<textarea name="aboutAr" lang="ar" dir="rtl" defaultValue={original?.about.ar} maxLength={600} required /></label>
            <label>{t.aboutEn}<textarea name="aboutEn" lang="en" dir="ltr" defaultValue={original?.about.en} maxLength={600} required /></label>
          </div>
          <label className={styles.check}>
            <input type="checkbox" name="acceptsTraining" defaultChecked={original?.acceptsTraining ?? false} /> {t.training}
          </label>
          <div className={styles.pair}>
            <label>{t.lat}<input name="lat" dir="ltr" defaultValue={original?.lat} type="number" step="any" min={-90} max={90} required /></label>
            <label>{t.lon}<input name="lon" dir="ltr" defaultValue={original?.lon} type="number" step="any" min={-180} max={180} required /></label>
          </div>
          <label>{t.source}<input name="source" dir="ltr" defaultValue={original?.source} type="url" maxLength={2048} required /></label>
          <label>{t.image}<input name="image" dir="ltr" defaultValue={original?.image ?? pharmacyPlaceholder} maxLength={2048} /></label>
          <div className={styles.actions}>
            <button type="submit" className="btn gold">{t.save}</button>
            <button type="button" className="btn" onClick={() => { setForm(null); setStatus(null); }}>{t.cancel}</button>
          </div>
        </form>
      )}
      {status && <p role={status === "error" ? "alert" : "status"} className="note">{t[status]}</p>}
      {ready && !rows.length && <p className="note">{t.empty}</p>}
      {ready && rows.map((item) => (
        <article className="editor-card" key={item.id}>
          <strong>{item.name[lang]}</strong>
          <p className="muted">{item.address[lang]} · {item.acceptsTraining ? t.training : t.trainingOff}</p>
          <div className={styles.actions}>
            <a className="btn" href={`/training/${item.id}`}>{t.view}</a>
            <button className="btn" type="button" aria-label={`${t.edit}: ${item.name[lang]}`} onClick={() => { setForm(item); setStatus(null); }}>{t.edit}</button>
            <button className="btn danger" type="button" aria-label={`${t.remove}: ${item.name[lang]}`} onClick={() => {
              if (!window.confirm(t.confirm)) return;
              if (update((current) => current.filter((entry) => entry.id !== item.id))) {
                if (original?.id === item.id) setForm(null);
                setStatus("removed");
              } else setStatus("error");
            }}>{t.remove}</button>
          </div>
        </article>
      ))}
    </section>
  );
}
