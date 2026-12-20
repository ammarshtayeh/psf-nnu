"use client";

import { FormEvent, useState } from "react";
import { useCampus } from "@/lib/campus-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/store";

export function CampusAdmin() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { site } = useSite();
  const { events } = useDesk();
  const campus = useCampus();
  const [error, setError] = useState("");

  function addHistory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const saved = campus.saveHistory({
      id: `hist-${Date.now()}`,
      year: String(data.get("year") || ""),
      title: { ar: String(data.get("titleAr") || ""), en: String(data.get("titleEn") || "") },
      body: { ar: String(data.get("bodyAr") || ""), en: String(data.get("bodyEn") || "") },
    });
    setError(saved ? "" : (ar ? "أكمل السنة والعنوان والنص باللغتين." : "Complete the year, title, and text in both languages."));
    if (saved) event.currentTarget.reset();
  }

  function addPoll(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const saved = campus.savePoll({
      id: `poll-${Date.now()}`,
      question: { ar: String(data.get("qAr") || ""), en: String(data.get("qEn") || "") },
      options: [
        { id: "a", label: { ar: String(data.get("aAr") || ""), en: String(data.get("aEn") || "") } },
        { id: "b", label: { ar: String(data.get("bAr") || ""), en: String(data.get("bEn") || "") } },
        { id: "c", label: { ar: String(data.get("cAr") || ""), en: String(data.get("cEn") || "") } },
      ],
      open: true,
      status: "draft",
    });
    setError(saved ? "" : (ar ? "أكمل السؤال والخيارات الثلاثة باللغتين." : "Complete the question and three options in both languages."));
    if (saved) event.currentTarget.reset();
  }

  return (
    <div className="editor">
      <h1 className="display">{ar ? "منصة الطالب" : "Student platform"}</h1>
      <p className="muted">{ar ? "التسجيل والشهادات والاستطلاع والأرشيف محفوظة في هذا المتصفح إلى أن يُربط الخادم." : "Registration, certificates, polls, and the archive stay in this browser until a server is connected."}</p>

      <h2>{ar ? "تسجيل الفعاليات" : "Event registration"}</h2>
      {events.map((item) => {
        const open = campus.openEvents.includes(item.id);
        const passes = campus.passes.filter((pass) => pass.eventId === item.id);
        return (
          <article className="editor-card" key={item.id}>
            <strong>{item.title[lang]}</strong>
            <p className="muted">{item.date} · {open ? (ar ? "التسجيل مفتوح" : "Registration open") : (ar ? "التسجيل مغلق" : "Registration closed")}</p>
            <button className="btn" type="button" onClick={() => campus.setEventOpen(item.id, !open)}>
              {open ? (ar ? "إغلاق التسجيل" : "Close registration") : (ar ? "فتح التسجيل" : "Open registration")}
            </button>
            {passes.map((pass) => (
              <p key={pass.id}>
                {pass.name} · {pass.attended ? (ar ? "حاضر" : "Attended") : (ar ? "مسجّل" : "Registered")}
                {!pass.attended && (
                  <button className="btn gold" type="button" onClick={() => {
                    const attended = campus.attendPass(pass.id);
                    if (!attended) return;
                    campus.issueCertificate({
                      name: attended.name,
                      email: attended.email,
                      title: item.title,
                      year: site.year,
                      source: "event",
                      sourceId: attended.passId,
                    });
                  }}>{ar ? "تسجيل الحضور وإصدار الشهادة" : "Mark attendance and issue certificate"}</button>
                )}
              </p>
            ))}
          </article>
        );
      })}

      <h2>{ar ? "الشهادات" : "Certificates"}</h2>
      {campus.certificates.length === 0 && <p className="note">{ar ? "لا توجد شهادات صادرة في هذا المتصفح." : "No certificates have been issued in this browser."}</p>}
      {campus.certificates.map((item) => (
        <article className="editor-card" key={item.id}>
          <strong>{item.name}</strong>
          <p className="muted">{item.id} · {item.title[lang]} · {item.revoked ? (ar ? "ملغاة" : "Revoked") : (ar ? "سارية" : "Valid")}</p>
          {!item.revoked && <button className="btn gold" type="button" onClick={() => campus.revokeCertificate(item.id)}>{ar ? "إلغاء الشهادة" : "Revoke certificate"}</button>}
        </article>
      ))}

      <h2>{ar ? "الاستطلاع" : "Polls"}</h2>
      <form className="form" onSubmit={addPoll}>
        <input name="qAr" required placeholder={ar ? "السؤال بالعربية" : "Question in Arabic"} />
        <input name="qEn" required placeholder={ar ? "السؤال بالإنجليزية" : "Question in English"} />
        <input name="aAr" required placeholder={ar ? "الخيار الأول عربي" : "Option 1 Arabic"} />
        <input name="aEn" required placeholder={ar ? "الخيار الأول إنجليزي" : "Option 1 English"} />
        <input name="bAr" required placeholder={ar ? "الخيار الثاني عربي" : "Option 2 Arabic"} />
        <input name="bEn" required placeholder={ar ? "الخيار الثاني إنجليزي" : "Option 2 English"} />
        <input name="cAr" required placeholder={ar ? "الخيار الثالث عربي" : "Option 3 Arabic"} />
        <input name="cEn" required placeholder={ar ? "الخيار الثالث إنجليزي" : "Option 3 English"} />
        <button className="btn" type="submit">{ar ? "حفظ كمسودة" : "Save as draft"}</button>
      </form>
      {campus.polls.map((poll) => (
        <article className="editor-card" key={poll.id}>
          <strong>{poll.question[lang]}</strong>
          <p className="muted">{poll.status === "published" ? (ar ? "منشور" : "Published") : (ar ? "مسودة" : "Draft")} · {poll.open ? (ar ? "مفتوح" : "Open") : (ar ? "مغلق" : "Closed")}</p>
          <button className="btn" type="button" onClick={() => campus.savePoll({ ...poll, status: "draft", open: false })}>{ar ? "حفظ كمسودة" : "Save as draft"}</button>
          <button className="btn gold" type="button" onClick={() => campus.savePoll({ ...poll, status: "published", open: true })}>{ar ? "نشر" : "Publish"}</button>
          <button className="btn" type="button" onClick={() => campus.savePoll({ ...poll, open: false })}>{ar ? "إغلاق الاستطلاع" : "Close poll"}</button>
        </article>
      ))}

      <h2>{ar ? "الخط الزمني" : "Timeline"}</h2>
      <form className="form" onSubmit={addHistory}>
        <input name="year" required placeholder={ar ? "السنة" : "Year"} />
        <input name="titleAr" required placeholder={ar ? "العنوان بالعربية" : "Title in Arabic"} />
        <input name="titleEn" required placeholder={ar ? "العنوان بالإنجليزية" : "Title in English"} />
        <input name="bodyAr" required placeholder={ar ? "النص بالعربية" : "Text in Arabic"} />
        <input name="bodyEn" required placeholder={ar ? "النص بالإنجليزية" : "Text in English"} />
        <button className="btn" type="submit">{ar ? "إضافة" : "Add"}</button>
      </form>
      {campus.history.map((item) => (
        <article className="editor-card" key={item.id}>
          <strong>{item.year} · {item.title[lang]}</strong>
          <p>{item.body[lang]}</p>
          <button className="btn gold" type="button" onClick={() => campus.removeHistory(item.id)}>{ar ? "حذف" : "Remove"}</button>
        </article>
      ))}

      <h2>{ar ? "ملف الإنجاز" : "Achievement portfolio"}</h2>
      {campus.achievements.length === 0 && <p className="note">{ar ? "لا توجد طلبات إنجاز." : "There are no achievement requests."}</p>}
      {campus.achievements.map((item) => (
        <article className="editor-card" key={item.id}>
          <strong>{item.title[lang]}</strong>
          <p className="muted">{item.email} · {item.status === "approved" ? (ar ? "معتمد" : "Approved") : (ar ? "بانتظار الاعتماد" : "Waiting for approval")}</p>
          {item.status !== "approved" && <button className="btn" type="button" onClick={() => campus.setAchievementStatus(item.id, "approved")}>{ar ? "اعتماد" : "Approve"}</button>}
        </article>
      ))}
      {error && <p className="note">{error}</p>}
    </div>
  );
}
