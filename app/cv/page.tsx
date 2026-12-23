"use client";

import { FormEvent, useEffect, useState } from "react";
import { MemberGate, useAuth } from "@/lib/auth";
import { cvFileTypes, cvReady, maxCvBytes, type CvMode, type CvRecord } from "@/lib/cv";
import { useCv } from "@/lib/cv-store";
import { useI18n } from "@/lib/i18n";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { PrivacyNote } from "@/components/PrivacyNote";
import styles from "./cv.module.css";

const empty = {
  fullName: "",
  phone: "",
  city: "",
  summary: "",
  education: "",
  experience: "",
  skills: "",
};

export default function CvPage() {
  return (
    <MemberGate>
      <CvDesk />
    </MemberGate>
  );
}

function CvDesk() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { session } = useAuth();
  const { ready, cvFor, saveCv } = useCv();
  const saved = session ? cvFor(session.email) : undefined;
  const [mode, setMode] = useState<CvMode>("built");
  const [form, setForm] = useState(empty);
  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState("");
  const [fileData, setFileData] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!saved) return;
    setMode(saved.mode);
    setForm({
      fullName: saved.fullName,
      phone: saved.phone,
      city: saved.city,
      summary: saved.summary,
      education: saved.education,
      experience: saved.experience,
      skills: saved.skills,
    });
    setFileName(saved.fileName);
    setFileType(saved.fileType);
    setFileData(saved.fileData);
  }, [saved]);

  function update(key: keyof typeof empty, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    if (!cvFileTypes.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) {
      setStatus(ar ? "ارفع ملف PDF أو Word فقط." : "Upload a PDF or Word file only.");
      return;
    }
    if (file.size > maxCvBytes) {
      setStatus(ar ? "حجم الملف أكبر من 400 كيلوبايت. اختر ملفاً أصغر لهذه المعاينة." : "The file is larger than 400 KB. Choose a smaller file for this preview.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFileName(file.name);
      setFileType(file.type || "application/octet-stream");
      setFileData(String(reader.result || ""));
      setStatus("");
    };
    reader.readAsDataURL(file);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session) return;
    const record: CvRecord = {
      email: session.email,
      mode,
      fullName: form.fullName,
      phone: form.phone,
      city: form.city,
      summary: form.summary,
      education: form.education,
      experience: form.experience,
      skills: form.skills,
      fileName,
      fileType,
      fileData,
      updatedAt: new Date().toISOString(),
    };
    setStatus(saveCv(record)
      ? (ar ? "تم حفظ السيرة في هذا المتصفح." : "The CV was saved in this browser.")
      : (ar ? "تعذّر حفظ السيرة. أكمل الاسم والتعليم، أو أرفق ملفاً صالحاً." : "The CV was not saved. Complete the name and education, or attach a valid file."));
  }

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "السيرة الذاتية" : "CV"}</p>
          <h1 className="display">{ar ? "ابنِ سيرتك أو أرفق ملفاً" : "Build a CV or attach a file"}</h1>
        </div>
        <p className="lede">{ar ? "السيرة تُحفظ في هذا المتصفح وتُرفق مع طلبات التدريب والعمل. هذه معاينة إلى أن يُربط الخادم." : "The CV stays in this browser and is attached to training and job applications. This is a preview until a server is connected."}</p>
      </header>
      {!ready && <PageSkeleton />}
      {ready && (
        <>
          <div className={styles.modes}>
            <button className={mode === "built" ? "btn" : "btn gold"} type="button" onClick={() => setMode("built")}>{ar ? "إنشاء سيرة في الموقع" : "Build a CV on the site"}</button>
            <button className={mode === "file" ? "btn" : "btn gold"} type="button" onClick={() => setMode("file")}>{ar ? "إرفاق سيرة جاهزة" : "Attach an existing CV"}</button>
          </div>
          <form className="form" onSubmit={submit}>
            <input required maxLength={80} value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder={ar ? "الاسم الكامل" : "Full name"} />
            <input maxLength={30} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder={ar ? "الهاتف" : "Phone"} />
            <input maxLength={60} value={form.city} onChange={(e) => update("city", e.target.value)} placeholder={ar ? "المدينة" : "City"} />
            {mode === "built" && (
              <>
                <textarea maxLength={600} value={form.summary} onChange={(e) => update("summary", e.target.value)} placeholder={ar ? "نبذة قصيرة" : "Short summary"} />
                <textarea required maxLength={600} value={form.education} onChange={(e) => update("education", e.target.value)} placeholder={ar ? "التعليم" : "Education"} />
                <textarea maxLength={800} value={form.experience} onChange={(e) => update("experience", e.target.value)} placeholder={ar ? "الخبرة أو التدريب" : "Experience or training"} />
                <textarea maxLength={400} value={form.skills} onChange={(e) => update("skills", e.target.value)} placeholder={ar ? "المهارات" : "Skills"} />
              </>
            )}
            {mode === "file" && (
              <label>
                {ar ? "ملف السيرة" : "CV file"}
                <input type="file" accept=".pdf,.doc,.docx,application/pdf" onChange={(e) => onFile(e.target.files?.[0])} />
                {fileName && <span className="muted">{fileName}</span>}
              </label>
            )}
            <button className="btn" type="submit">{ar ? "حفظ السيرة" : "Save the CV"}</button>
          </form>
          {status && <p className="note" role="status">{status}</p>}
          {cvReady(saved) && (
            <section className={styles.preview}>
              <h2>{ar ? "السيرة المحفوظة" : "Saved CV"}</h2>
              <p>{saved?.fullName} · {saved?.city || (ar ? "بدون مدينة" : "No city")}</p>
              {saved?.mode === "file" ? (
                <p><a href={saved.fileData} download={saved.fileName}>{saved.fileName}</a></p>
              ) : (
                <>
                  {saved?.summary && <p>{saved.summary}</p>}
                  <p>{saved?.education}</p>
                  {saved?.experience && <p>{saved.experience}</p>}
                  {saved?.skills && <p className="muted">{saved.skills}</p>}
                </>
              )}
            </section>
          )}
          <PrivacyNote />
        </>
      )}
    </main>
  );
}
