"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { palestineCities } from "@/lib/palestine-cities";
import { toPharmacy, usePharmacyIntake } from "@/lib/pharmacy-intake-store";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";

export function PharmacyIntakeDesk() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { ready, rows, setStatus } = usePharmacyIntake();
  const directory = usePharmacyDirectory();
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const link = typeof window === "undefined" ? "/pharmacy/join" : `${window.location.origin}/pharmacy/join`;
  const pending = rows.filter((row) => row.status === "pending");
  const closed = rows.filter((row) => row.status !== "pending");

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function approve(id: string) {
    const row = rows.find((item) => item.id === id);
    const pharmacy = row ? toPharmacy({ ...row, pharmacyId: `join-${row.id}` }) : null;
    if (!pharmacy || !directory.update((current) => current.some((item) => item.id === pharmacy.id) ? current : [...current, pharmacy])) {
      setNote(ar ? "لم يُعتمد الطلب. تحقّق من البيانات." : "The request was not approved. Check the details.");
      return;
    }
    setStatus(id, "approved", pharmacy.id);
    setNote(ar ? "اعتُمد الطلب وظهر في دليل الصيدليات." : "The request was approved and now appears in the pharmacy directory.");
  }

  return (
    <section className="editor" aria-labelledby="pharmacy-intake-title">
      <h2 id="pharmacy-intake-title">{ar ? "استمارة إضافة صيدلية" : "Pharmacy addition form"}</h2>
      <p className="muted">
        {ar
          ? "انسخ الرابط وأرسله للصيدلية. الطلبات تبقى مخفية عن الدليل إلى أن تعتمدها من هنا. الحفظ في هذا المتصفح إلى أن يُربط الخادم."
          : "Copy the link and send it to the pharmacy. Requests stay out of the directory until you approve them here. They are saved in this browser until a server is connected."}
      </p>
      <p><code dir="ltr">{link}</code></p>
      <button className="btn" type="button" onClick={copy}>{copied ? (ar ? "تم نسخ الرابط" : "Link copied") : (ar ? "انسخ الرابط" : "Copy the link")}</button>
      {!ready && <p className="note">{ar ? "جارٍ تحميل الطلبات…" : "Loading requests…"}</p>}
      {ready && pending.length === 0 && <p className="note">{ar ? "لا توجد طلبات بانتظار الاعتماد." : "There are no requests waiting for approval."}</p>}
      {pending.map((row) => {
        const city = palestineCities.find((item) => item.id === row.cityId);
        return (
          <article className="editor-card" key={row.id}>
            <strong>{row.nameAr}</strong>
            <p className="muted">{city?.[lang]} · {row.addressAr}</p>
            <p>{row.about || (ar ? "بدون نبذة" : "No description")}</p>
            <p className="muted">{[row.phone, row.email].filter(Boolean).join(" · ") || (ar ? "بدون تواصل" : "No contact")}</p>
            <p className="muted" dir="ltr">{row.lat}, {row.lon}</p>
            <p>{row.acceptsTraining ? (ar ? "تستقبل تدريباً" : "Accepting trainees") : (ar ? "لا تستقبل تدريباً" : "Not accepting trainees")}</p>
            <div className="row">
              <button className="btn gold" type="button" onClick={() => approve(row.id)}>{ar ? "اعتماد" : "Approve"}</button>
              <button className="btn danger" type="button" onClick={() => { setStatus(row.id, "rejected"); setNote(ar ? "رُفض الطلب ولم يُنشر." : "The request was rejected and was not published."); }}>{ar ? "رفض" : "Reject"}</button>
            </div>
          </article>
        );
      })}
      {note && <p className="note" role="status">{note}</p>}
      {closed.length > 0 && (
        <div>
          <h3>{ar ? "طلبات سابقة" : "Earlier requests"}</h3>
          {closed.map((row) => (
            <p key={row.id}>{row.nameAr} · {row.status === "approved" ? (ar ? "معتمد" : "Approved") : (ar ? "مرفوض" : "Rejected")}</p>
          ))}
        </div>
      )}
    </section>
  );
}
