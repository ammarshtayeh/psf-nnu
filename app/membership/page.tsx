"use client";

import { FormEvent, useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { Logo } from "@/components/Logo";
import { MemberQr } from "@/components/MemberQr";
import { StatusTrack } from "@/components/StatusTrack";
import { Reveal } from "@/components/Reveal";
import { PrivacyNote } from "@/components/PrivacyNote";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { useSite } from "@/lib/store";

export default function MembershipPage() {
  const { lang } = useI18n();
  const { site } = useSite();
  const { members, apply, renew } = useOps();
  const ar = lang === "ar";
  const [email, setEmail] = useState("");
  useEffect(() => {
    const saved = localStorage.getItem("psf-member-email");
    if (saved) setEmail(saved);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nextEmail = String(data.get("email") || "");
    apply({
      name: String(data.get("name") || ""),
      email: nextEmail,
      track: String(data.get("track") || ""),
      year: site.year,
    });
    setEmail(nextEmail);
    localStorage.setItem("psf-member-email", nextEmail);
    event.currentTarget.reset();
  }

  const card = members.find((item) => item.email === email) ?? null;

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <BrandMark />
          <p className="kicker">{ar ? "الانتساب" : "Membership"}</p>
          <h1 className="display">{ar ? "بطاقة عضوية رقمية" : "A digital membership card"}</h1>
        </div>
        <p className="lede">
          {ar
            ? "الدرجة الأولى لطلاب الصيدلة، والثانية لطلاب الجامعة. البطاقة تُفعَّل بعد اعتماد الأمانة العامة، والتجديد سنوي."
            : "First degree for pharmacy students, second degree for other university students. The card turns on after the secretary general approves it, and renewal is yearly."}
        </p>
      </header>

      <Reveal>
      <form className="form section" onSubmit={submit}>
        <input name="name" required placeholder={ar ? "الاسم الكامل" : "Full name"} />
        <input name="email" required type="email" placeholder={ar ? "البريد الجامعي" : "University email"} />
        <select name="track" defaultValue={ar ? "صيدلة" : "Pharmacy"}>
          <option>{ar ? "صيدلة" : "Pharmacy"}</option>
          <option>{ar ? "تجميل" : "Cosmetology"}</option>
          <option>{ar ? "طالب جامعة" : "University student"}</option>
        </select>
        <button className="btn" type="submit">{ar ? "إرسال الطلب" : "Send the application"}</button>
      </form>
      <PrivacyNote />
      </Reveal>

      {card && (
        <article className="pass">
          <Logo />
          <div>
            <span className="chip">{card.status === "active" ? (ar ? "سارية" : "Active") : ar ? "بانتظار الاعتماد" : "Waiting for approval"}</span>
            <h2>{card.name}</h2>
            <p className="muted">{card.track} · {card.year}{card.renewed ? (ar ? " · مجدّدة" : " · Renewed") : ""}</p>
            <p className="muted">{card.id}</p>
            {card.status === "active" && (
              <button className="btn gold" type="button" onClick={() => renew(card.id)}>
                {ar ? "طلب التجديد" : "Renew"}
              </button>
            )}
          </div>
          <MemberQr id={card.id} />
        </article>
      )}
      {card && (
        <StatusTrack
          steps={ar ? ["أُرسل", "قيد المراجعة", "سارية"] : ["Sent", "Under review", "Active"]}
          current={card.status === "active" ? 2 : 1}
        />
      )}
      {card && (
        <p className="no-print"><button className="btn" type="button" onClick={() => window.print()}>{ar ? "اطبع البطاقة" : "Print the card"}</button></p>
      )}
    </main>
  );
}
