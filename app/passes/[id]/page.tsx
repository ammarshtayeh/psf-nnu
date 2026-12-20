"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PassCard } from "@/components/PassCard";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { useCampus } from "@/lib/campus-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";

export default function PassLookupPage() {
  const params = useParams<{ id: string }>();
  const raw = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = decodeURIComponent(raw || "");
  const { lang } = useI18n();
  const ar = lang === "ar";
  const campus = useCampus();
  const { events } = useDesk();
  const { regs, ready: opsReady } = useOps();
  const eventPass = campus.passes.find((item) => item.id === id);
  const event = eventPass ? events.find((item) => item.id === eventPass.eventId) : undefined;
  const conf = regs.find((item) => item.id === id);
  const ready = campus.ready && opsReady;

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "تحقق" : "Verification"}</p>
          <h1 className="display">{ar ? "بطاقة الدخول" : "Entry pass"}</h1>
        </div>
        <p className="lede">{ar ? "الصفحة تعرض حالة البطاقة فقط، من غير البريد." : "This page shows the pass status only, without the email."}</p>
      </header>
      {!ready && <PageSkeleton />}
      {ready && eventPass && event && (
        <PassCard
          kicker={ar ? "بطاقة فعالية" : "Event pass"}
          title={eventPass.name}
          status={eventPass.attended ? (ar ? "حاضر" : "Attended") : (ar ? "مسجّل" : "Registered")}
          lines={[event.title[lang], `${event.date} · ${event.time}`, eventPass.id]}
          path={`/passes/${eventPass.id}`}
        />
      )}
      {ready && conf && (
        <PassCard
          kicker={ar ? "بطاقة المؤتمر" : "Conference pass"}
          title={conf.name}
          status={conf.attended ? (ar ? "حاضر" : "Attended") : (ar ? "لم يُسجَّل الدخول" : "Not checked in")}
          lines={[conf.id]}
          path={`/passes/${conf.id}`}
        />
      )}
      {ready && !eventPass && !conf && <p className="note" role="status">{ar ? "لا توجد بطاقة بهذا الرمز في هذا المتصفح." : "No pass with this code is saved in this browser."}</p>}
      <p><Link href="/calendar">{ar ? "مركز الفعاليات" : "Events hub"}</Link></p>
    </main>
  );
}
