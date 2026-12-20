"use client";

import { FormEvent, useState } from "react";
import { PrivacyNote } from "@/components/PrivacyNote";
import { useDesk } from "@/lib/desk-store";
import { useI18n, useUi } from "@/lib/i18n";

export default function ContactPage() {
  const t = useUi();
  const { lang } = useI18n();
  const { sendContact } = useDesk();
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const saved = sendContact({
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      topic: String(data.get("topic") || ""),
      body: String(data.get("body") || ""),
    });
    setStatus(saved
      ? (lang === "ar" ? "حُفظت الرسالة. الإدارة تقدر تتابعها من لوحة التحكم." : "The message was saved. The administration can follow it from the dashboard.")
      : (lang === "ar" ? "تعذّر حفظ الرسالة. تحقّق من الاسم والبريد والنص." : "The message was not saved. Check the name, email, and text."));
    if (saved) event.currentTarget.reset();
  }

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.contactKicker}</p>
          <h1 className="display">{t.contactTitle}</h1>
        </div>
        <p className="lede">{t.contactPlace}</p>
      </header>
      <form className="form" onSubmit={submit}>
        <input required name="name" placeholder={t.name} maxLength={80} />
        <input required name="email" type="email" placeholder={t.email} />
        <select name="topic" defaultValue={t.inquiry}>
          <option>{t.inquiry}</option>
          <option>{t.membershipOpt}</option>
          <option>{t.partnership}</option>
          <option>{t.tabConference}</option>
        </select>
        <textarea required name="body" placeholder={t.message} maxLength={1200} />
        <button className="btn" type="submit">{t.send}</button>
        {status && <p className="note" role="status">{status}</p>}
      </form>
      <PrivacyNote />
    </main>
  );
}
