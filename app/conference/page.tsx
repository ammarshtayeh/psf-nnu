"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { PassCard } from "@/components/PassCard";
import { useCampus } from "@/lib/campus-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { useSite } from "@/lib/store";

export default function ConferencePage() {
  const { lang } = useI18n();
  const { site } = useSite();
  const { regs, register } = useOps();
  const campus = useCampus();
  const ar = lang === "ar";
  const [track, setTrack] = useState(ar ? "الكل" : "All");
  const [currentId, setCurrentId] = useState("");
  useEffect(() => {
    const saved = localStorage.getItem("psf-conf-id");
    if (saved) setCurrentId(saved);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const id = register({
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
    });
    setCurrentId(id);
    localStorage.setItem("psf-conf-id", id);
    event.currentTarget.reset();
  }

  const pass = regs.find((item) => item.id === currentId) ?? null;
  const certificate = pass ? campus.certificates.find((item) => item.source === "conference" && item.sourceId === pass.id && !item.revoked) : undefined;

  useEffect(() => {
    if (!campus.ready || !pass?.attended || certificate) return;
    campus.issueCertificate({
      name: pass.name,
      email: pass.email,
      title: { ar: "شهادة حضور المؤتمر السنوي", en: "Annual conference attendance certificate" },
      year: site.year,
      source: "conference",
      sourceId: pass.id,
    });
  }, [campus.ready, pass?.attended, pass?.id, pass?.name, pass?.email, certificate, campus.issueCertificate, site.year]);
  const tracks = ar ? ["الكل", "صيدلة", "تجميل"] : ["All", "صيدلة", "تجميل"];
  const visible = site.sessions.filter((item) => track === "الكل" || track === "All" || item.track === track);

  return (
    <main className="confx">
      <header className="confx-hero">
        <img src="/hero-conference.jpg" alt="" />
        <div className="confx-shade" />
        <div className="frame confx-copy">
          <p>PSF-NNU · {site.year}</p>
          <h1>{ar ? "المؤتمر السنوي" : "Annual conference"}</h1>
          <span>
            {ar
              ? "تسجيل، جدول المحاضرات، المعرض، حضور برمز على الجوال، ثم شهادة بعد تسجيل الدخول."
              : "Registration, the lecture agenda, the exhibition, a phone pass, then a certificate after attendance is recorded."}
          </span>
          <nav>
            <a href="#register">{ar ? "التسجيل" : "Register"}</a>
            <a href="#agenda">{ar ? "الجدول" : "Agenda"}</a>
            <a href="#exhibition">{ar ? "المعرض" : "Exhibition"}</a>
          </nav>
        </div>
      </header>

      <section className="confx-register" id="register">
        <div className="frame confx-split">
          <form className="form" onSubmit={submit}>
            <h2>{ar ? "التسجيل" : "Register"}</h2>
            <input name="name" required placeholder={ar ? "الاسم" : "Name"} />
            <input name="email" required type="email" placeholder={ar ? "البريد" : "Email"} />
            <button className="btn" type="submit">{ar ? "إصدار بطاقة الحضور" : "Issue the pass"}</button>
            <p className="muted">{ar ? "التسجيل محفوظ في هذا المتصفح إلى أن يُربط الخادم." : "Registration is saved in this browser until a server is connected."}</p>
          </form>
          <article className="confx-pass">
            {pass ? (
              <PassCard
                kicker={ar ? "بطاقة المؤتمر" : "Conference pass"}
                title={pass.name}
                status={pass.attended ? (ar ? "حاضر" : "Attended") : ar ? "لم يُسجَّل الدخول" : "Not checked in"}
                lines={[pass.id, ar ? "يُمسح الرمز عند الباب من لوحة التحكم. الشهادة تُفتح بعد ذلك." : "The desk scans this code from the admin panel. The certificate opens after that."]}
                path={`/passes/${pass.id}`}
              />
            ) : (
              <p className="muted">{ar ? "بطاقة الحضور تظهر هنا بعد التسجيل." : "The attendance pass appears here after registration."}</p>
            )}
          </article>
        </div>
      </section>

      {pass?.attended && certificate && (
        <article className="cert confx-cert" id="certificate">
          <p className="kicker">PSF-NNU · {site.year}</p>
          <h2 className="display">{ar ? "شهادة حضور" : "Certificate of attendance"}</h2>
          <p>{pass.name}</p>
          <p className="muted">{ar ? "المؤتمر السنوي لاتحاد طلاب الصيدلة" : "Annual conference of the Pharmaceutical Students’ Federation"}</p>
          <p className="muted">{certificate.id}</p>
          <p><Link href={`/certificates/${certificate.id}`}>{ar ? "صفحة التحقق من الشهادة" : "Certificate verification page"}</Link></p>
          <button className="btn" type="button" onClick={() => window.print()}>{ar ? "طباعة" : "Print"}</button>
        </article>
      )}

      <section className="confx-agenda" id="agenda">
        <div className="frame">
          <header className="journal-head">
            <div>
              <p className="eyebrow">{ar ? "البرنامج" : "Program"}</p>
              <h2>{ar ? "الجدول" : "Agenda"}</h2>
            </div>
            <div className="row">
              {tracks.map((item) => (
                <button key={item} className={item === track ? "btn" : "btn gold"} type="button" onClick={() => setTrack(item)}>
                  {item === "صيدلة" ? (ar ? "صيدلة" : "Pharmacy") : item === "تجميل" ? (ar ? "تجميل" : "Cosmetology") : item}
                </button>
              ))}
            </div>
          </header>
          <ol>
            {visible.map((item, index) => (
              <li key={item.id}>
                <em>{String(index + 1).padStart(2, "0")}</em>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.place} · {item.kind}</p>
                </div>
                <span>{ar ? "المتحدث يُعلن بعد الاعتماد." : "The speaker is published after approval."}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="confx-expo" id="exhibition">
        <div className="frame">
          <header className="journal-head">
            <div>
              <p className="eyebrow">{ar ? "الرعاة" : "Sponsors"}</p>
              <h2>{ar ? "المعرض" : "Exhibition"}</h2>
            </div>
          </header>
          <div className="partner-board">
            {site.partners.map((item) => (
              <article key={item.id}>
                <small>{item.tier}</small>
                <strong>{item.name}</strong>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
