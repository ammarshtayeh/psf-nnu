"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useI18n, useUi, type Lang } from "@/lib/i18n";
import { galleryUploadLimit, galleryUploadTypes, initialStoreStat, isGallerySource, type GalleryPhoto, type LocalizedText, type Testimonial } from "@/lib/showcase";
import { showcaseCopy } from "@/lib/showcase-copy";
import { useShowcase } from "@/lib/showcase-store";
import { useSite } from "@/lib/store";
import styles from "./showcase-admin.module.css";

type Copy = (typeof showcaseCopy)[Lang];
type FeedbackKey = "saved" | "removed" | "saveError" | "requiredError" | "sourceError" | "uploadError";
const localizedLanguages = { ar: "العربية", en: "English" } as const;
const locales = ["ar", "en"] as const;

function Feedback({ value, copy }: { value: FeedbackKey | null; copy: Copy }) {
  const error = value && value.endsWith("Error");
  return (
    <p className={value ? (error ? "note" : "muted") : styles.emptyFeedback} role={error ? "alert" : "status"}>
      {value && copy[value]}
    </p>
  );
}

function LocalizedFields({ name, label, value, multiline, optional, maxLength }: {
  name: string;
  label: string;
  value?: LocalizedText;
  multiline?: boolean;
  optional?: boolean;
  maxLength: number;
}) {
  return (
    <div className={styles.pair}>
      {locales.map((locale) => {
        const attrs = {
          name: `${name}-${locale}`,
          lang: locale,
          dir: locale === "ar" ? "rtl" : "ltr",
          defaultValue: value?.[locale] ?? "",
          required: !optional,
          maxLength,
        };
        return (
          <label key={locale}>
            <span>{label} · <span lang={locale}>{localizedLanguages[locale]}</span></span>
            {multiline ? <textarea {...attrs} /> : <input {...attrs} />}
          </label>
        );
      })}
    </div>
  );
}

function field(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

function localized(data: FormData, name: string): LocalizedText {
  return { ar: field(data, `${name}-ar`), en: field(data, `${name}-en`) };
}

function rowId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function CollectionList<T extends { id: string }>({ items, title, preview, edit, remove, copy, disabled }: {
  items: T[];
  title: (item: T) => string;
  preview?: (item: T) => ReactNode;
  edit: (id: string) => void;
  remove: (id: string) => void;
  copy: Copy;
  disabled?: boolean;
}) {
  return (
    <ul className={styles.items}>
      {items.map((item) => {
        const label = title(item);
        return (
          <li className={`editor-card ${styles.item}`} key={item.id}>
            {preview?.(item)}
            <strong>{label}</strong>
            <div className={styles.actions}>
              <button type="button" className="btn" aria-label={`${copy.edit}: ${label}`} disabled={disabled} onClick={() => edit(item.id)}>{copy.edit}</button>
              <button type="button" className="btn danger" aria-label={`${copy.remove}: ${label}`} disabled={disabled} onClick={() => remove(item.id)}>{copy.remove}</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function upsert<T extends { id: string }>(items: T[], next: T, isEdit: boolean) {
  return isEdit ? items.map((item) => item.id === next.id ? next : item) : [...items, next];
}

function TestimonialsEditor({ lang, copy }: { lang: Lang; copy: Copy }) {
  const { data: { testimonials }, ready, save } = useShowcase();
  const [editing, setEditing] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackKey | null>(null);
  const current = testimonials.find((item) => item.id === editing);

  function choose(id: string | null) {
    setEditing(id);
    setFeedback(null);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const attribution = localized(data, "attribution");
    const quote = localized(data, "quote");
    if (!locales.every((locale) => attribution[locale] && quote[locale])) {
      setFeedback("requiredError");
      return;
    }
    const next: Testimonial = {
      id: current?.id ?? rowId(),
      audience: data.get("audience") === "company" ? "company" : "student",
      attribution,
      quote,
    };
    if (!save((latest) => ({ ...latest, testimonials: upsert(latest.testimonials, next, Boolean(current)) }))) {
      setFeedback("saveError");
      return;
    }
    if (!current) form.reset();
    setEditing(null);
    setFeedback("saved");
  }

  function remove(id: string) {
    if (!save((latest) => ({ ...latest, testimonials: latest.testimonials.filter((item) => item.id !== id) }))) {
      setFeedback("saveError");
      return;
    }
    if (editing === id) setEditing(null);
    setFeedback("removed");
  }

  return (
    <section className="editor" aria-labelledby="admin-testimonials">
      <h2 id="admin-testimonials">{copy.testimonials}</h2>
      <p className="note">{copy.testimonialIntro}</p>
      <form className={`editor-card ${styles.form}`} key={current?.id ?? "new"} onSubmit={submit}>
        <h3>{current ? copy.editTestimonial : copy.newTestimonial}</h3>
        <label>
          {copy.audience}
          <select name="audience" defaultValue={current?.audience ?? "student"}>
            <option value="student">{copy.student}</option>
            <option value="company">{copy.company}</option>
          </select>
        </label>
        <LocalizedFields name="attribution" label={copy.attribution} value={current?.attribution} maxLength={100} />
        <LocalizedFields name="quote" label={copy.quote} value={current?.quote} multiline maxLength={600} />
        <div className={styles.actions}>
          <button type="submit" className="btn gold" disabled={!ready}>{current ? copy.save : copy.add}</button>
          {current && <button type="button" className="btn" onClick={() => choose(null)}>{copy.cancel}</button>}
        </div>
      </form>
      <Feedback value={feedback} copy={copy} />
      {ready && (testimonials.length > 0
        ? <CollectionList items={testimonials} title={(item) => item.attribution[lang]} edit={choose} remove={remove} copy={copy} />
        : <p className="muted">{copy.noTestimonials}</p>)}
    </section>
  );
}

function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject();
    reader.onerror = reader.onabort = () => reject();
    reader.readAsDataURL(file);
  });
}

function GalleryEditor({ lang, copy }: { lang: Lang; copy: Copy }) {
  const { data: { photos }, ready, save } = useShowcase();
  const [editing, setEditing] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackKey | null>(null);
  const [pending, setPending] = useState(false);
  const current = photos.find((photo) => photo.id === editing);
  const isUpload = current?.src.startsWith("data:");

  function choose(id: string | null) {
    setEditing(id);
    setFeedback(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = localized(data, "title");
    const alt = localized(data, "alt");
    if (!locales.every((locale) => title[locale] && alt[locale])) {
      setFeedback("requiredError");
      return;
    }
    let src = field(data, "src") || (isUpload ? current?.src ?? "" : "");
    const file = data.get("upload");
    if (file instanceof File && file.name) {
      if (!file.size || file.size > galleryUploadLimit || !galleryUploadTypes.some((type) => type === file.type)) {
        setFeedback("uploadError");
        return;
      }
      setPending(true);
      try {
        src = await readImage(file);
      } catch {
        if (form.isConnected) setFeedback("uploadError");
        return;
      } finally {
        if (form.isConnected) setPending(false);
      }
      if (!form.isConnected) return;
    }
    if (!isGallerySource(src)) {
      setFeedback("sourceError");
      return;
    }
    const next: GalleryPhoto = {
      id: current?.id ?? rowId(),
      title,
      alt,
      caption: localized(data, "caption"),
      sample: data.has("sample"),
      src,
    };
    if (!save((latest) => ({ ...latest, photos: upsert(latest.photos, next, Boolean(current)) }))) {
      setFeedback("saveError");
      return;
    }
    if (!current) form.reset();
    setEditing(null);
    setFeedback("saved");
  }

  function remove(id: string) {
    if (!save((latest) => ({ ...latest, photos: latest.photos.filter((item) => item.id !== id) }))) {
      setFeedback("saveError");
      return;
    }
    if (editing === id) setEditing(null);
    setFeedback("removed");
  }

  return (
    <section className="editor" aria-labelledby="admin-gallery">
      <h2 id="admin-gallery">{copy.gallery}</h2>
      <form className={`editor-card ${styles.form}`} key={current?.id ?? "new"} onSubmit={submit} aria-busy={pending}>
        <h3>{current ? copy.editPhoto : copy.newPhoto}</h3>
        <label>
          {copy.source}
          <input name="src" dir="ltr" defaultValue={isUpload ? "" : current?.src ?? ""} maxLength={2048} aria-describedby="gallery-source-hint" />
          <small id="gallery-source-hint">{isUpload ? copy.uploaded : copy.sourceHint}</small>
        </label>
        <label>{copy.upload}<input name="upload" type="file" accept={galleryUploadTypes.join(",")} /></label>
        <LocalizedFields name="title" label={copy.title} value={current?.title} maxLength={120} />
        <LocalizedFields name="alt" label={copy.alt} value={current?.alt} maxLength={180} />
        <LocalizedFields name="caption" label={copy.caption} value={current?.caption} optional maxLength={300} />
        <label className={styles.check}>
          <input type="checkbox" name="sample" defaultChecked={current?.sample ?? true} /> {copy.markSample}
        </label>
        <div className={styles.actions}>
          <button type="submit" className="btn gold" disabled={!ready || pending}>{current ? copy.save : copy.add}</button>
          {current && <button type="button" className="btn" disabled={pending} onClick={() => choose(null)}>{copy.cancel}</button>}
        </div>
      </form>
      <Feedback value={feedback} copy={copy} />
      {ready && (photos.length > 0
        ? <CollectionList items={photos} title={(photo) => photo.title[lang]} edit={choose} remove={remove} copy={copy} disabled={pending}
            preview={(photo) => <img className={styles.thumbnail} src={photo.src} alt="" loading="lazy" referrerPolicy="no-referrer" />} />
        : <p className="muted">{copy.noPhotos}</p>)}
    </section>
  );
}

export function ShowcaseEditor() {
  const { lang } = useI18n();
  const copy = showcaseCopy[lang];
  return (
    <div className={styles.stack}>
      <header className="editor">
        <h1 className="display">{copy.adminTab}</h1>
        <p className="muted">{copy.adminHint}</p>
      </header>
      <TestimonialsEditor lang={lang} copy={copy} />
      <GalleryEditor lang={lang} copy={copy} />
    </div>
  );
}

export function ShowcaseStatsEditor() {
  const { lang } = useI18n();
  const copy = showcaseCopy[lang];
  const t = useUi();
  const { site, ready: siteReady, setField } = useSite();
  const { data, ready, save } = useShowcase();
  const [feedback, setFeedback] = useState<FeedbackKey | null>(null);

  function setStoreStat(value: string) {
    const saved = save((current) => ({ ...current, storeStat: value }));
    setFeedback(saved ? null : "saveError");
  }

  const fields = [
    { label: t.fieldMembers, value: site.membersStat, enabled: siteReady, change: (value: string) => setField({ membersStat: value }) },
    { label: copy.stores, value: data.storeStat ?? initialStoreStat, enabled: ready, change: setStoreStat },
    { label: t.fieldActivities, value: site.activitiesStat, enabled: siteReady, change: (value: string) => setField({ activitiesStat: value }) },
    { label: t.fieldPartners, value: site.partnersStat, enabled: siteReady, change: (value: string) => setField({ partnersStat: value }) },
  ];

  return (
    <section className="editor" aria-labelledby="admin-stats">
      <h2 id="admin-stats">{copy.numbers}</h2>
      <p className="muted">{copy.statsHint}</p>
      {fields.map(({ label, value, enabled, change }) => (
        <div className={`editor-card ${styles.statField}`} key={label}>
          <label>
            {label}
            <input dir="ltr" value={value} disabled={!enabled} placeholder={copy.missingStat} onChange={(event) => change(event.target.value)} />
          </label>
          <button type="button" className="btn danger" disabled={!enabled || !value} aria-label={`${copy.remove}: ${label}`} onClick={() => change("")}>{copy.remove}</button>
        </div>
      ))}
      <Feedback value={feedback} copy={copy} />
    </section>
  );
}
