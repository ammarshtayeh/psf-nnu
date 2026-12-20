"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useParams } from "next/navigation";
import { PassCard } from "@/components/PassCard";
import { PrivacyNote } from "@/components/PrivacyNote";
import { ShareActions } from "@/components/ShareActions";
import { StatusTrack } from "@/components/StatusTrack";
import { useAuth } from "@/lib/auth";
import { useCampus } from "@/lib/campus-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { downloadEvent } from "@/lib/share";

export default function EventPage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { session } = useAuth();
  const { events, ready } = useDesk();
  const campus = useCampus();
  const event = events.find((item) => item.id === id);
  const open = campus.openEvents.includes(id);
  const pass = session ? campus.passes.find((item) => item.eventId === id && item.email === session.email) : undefined;
  const certificate = pass ? campus.certificates.find((item) => item.sourceId === pass.id && !item.revoked) : undefined;
  const [status, setStatus] = useState("");

  function submit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    if (!session) return;
    const data = new FormData(formEvent.currentTarget);
    const result = campus.registerEvent({
      eventId: id,
      email: session.email,
      name: String(data.get("name") || ""),
    });
    setStatus(
      result === "saved" ? (ar ? "حُفظ التسجيل وصدرت بطاقة الفعالية في هذا المتصفح." : "Registration was saved and the event pass was issued in this browser.")
        : result === "duplicate" ? (ar ? "أنت مسجّل في هذه الفعالية." : "You are already registered for this event.")
          : result === "closed" ? (ar ? "التسجيل غير مفتوح بعد." : "Registration is not open yet.")
            : (ar ? "تعذّر حفظ التسجيل. تحقّق من الاسم." : "Registration was not saved. Check the name."),
    );
  }

  return (
    <main className="shell page">
      <p><Link href="/calendar">{ar ? "العودة إلى مركز الفعاليات" : "Back to the events hub"}</Link></p>
      {!ready && <p className="note">{ar ? "جارٍ فتح الفعالية…" : "Opening the event…"}</p>}
      {ready && !event && <p className="note" role="status">{ar ? "هذه الفعالية غير موجودة في التقويم الحالي." : "This event is not on the current calendar."}</p>}
      {event && (
        <>
          <header className="index-hero">
            <div>
              <p className="kicker">{event.date} · {event.time}</p>
              <h1 className="display">{event.title[lang]}</h1>
            </div>
            <p className="lede">{event.detail[lang]}</p>
          </header>
          <p className="muted">{event.place[lang]}</p>
          <ShareActions text={`${event.title[lang]} · ${event.date} ${event.time}`} path={`/calendar/${event.id}`} onCalendar={() => downloadEvent(event, lang)} />
          <section className="section">
            <h2>{ar ? "التسجيل وبطاقة الفعالية" : "Registration and event pass"}</h2>
            <p className="note">{ar ? "التسجيل يُحفظ في هذا المتصفح. لا يُفتح إلا عندما تعتمده الإدارة من لوحة التحكم." : "Registration is saved in this browser. It opens only after the administration enables it."}</p>
            {!open && <p className="muted">{ar ? "التسجيل مغلق حالياً. الموعد ظاهر للعلم إلى أن يعتمد الاتحاد فتح المقاعد." : "Registration is closed. The date is listed until the federation opens seats."}</p>}
            {open && !session && <p><Link href="/login">{ar ? "سجّل الدخول كمنتسب للتسجيل." : "Sign in as a member to register."}</Link></p>}
            {open && session?.role === "member" && !pass && (
              <form className="form" onSubmit={submit}>
                <input name="name" required maxLength={80} placeholder={ar ? "الاسم الكامل" : "Full name"} />
                <button className="btn" type="submit">{ar ? "تسجيل وإصدار البطاقة" : "Register and issue the pass"}</button>
              </form>
            )}
            {open && session?.role === "admin" && <p className="muted">{ar ? "حساب الإدارة يفتح التسجيل من لوحة التحكم، وتسجيل الطالب يتم بحساب المنتسب." : "The admin account opens registration from the dashboard. Students register with a member account."}</p>}
            {status && <p className="note" role="status">{status}</p>}
            {pass && (
              <>
                <PassCard
                  kicker={ar ? "بطاقة فعالية" : "Event pass"}
                  title={pass.name}
                  status={pass.attended ? (ar ? "حاضر" : "Attended") : (ar ? "مسجّل" : "Registered")}
                  lines={[event.title[lang], `${event.date} · ${event.time}`, pass.id]}
                  path={`/passes/${pass.id}`}
                />
                <StatusTrack
                  steps={ar ? ["مسجّل", "حاضر", "شهادة"] : ["Registered", "Attended", "Certificate"]}
                  current={certificate ? 2 : pass.attended ? 1 : 0}
                />
                {certificate && <p><Link href={`/certificates/${certificate.id}`}>{ar ? "عرض الشهادة والتحقق" : "View and verify the certificate"}</Link></p>}
              </>
            )}
            {session?.role === "member" && open && <PrivacyNote />}
          </section>
        </>
      )}
    </main>
  );
}
