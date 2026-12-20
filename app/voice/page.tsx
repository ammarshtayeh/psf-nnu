"use client";

import { FormEvent, useState } from "react";
import { PrivacyNote } from "@/components/PrivacyNote";
import { useAuth } from "@/lib/auth";
import { useCampus } from "@/lib/campus-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n, useUi } from "@/lib/i18n";
import styles from "@/components/desk.module.css";

const copy = {
  ar: {
    lede: "الملاحظة تُحفظ في هذا المتصفح وتظهر للإدارة. لن تُنشر للعامة. عند ربط الخادم تنتقل المتابعة إلى قاعدة البيانات.",
    mine: "رسائلك",
    empty: "لا توجد رسائل محفوظة من هذا البريد.",
    sent: "حُفظت الملاحظة. الإدارة تقدر تتابعها من لوحة التحكم.",
    invalid: "تعذّر الحفظ. تحقّق من البريد والموضوع والنص.",
    reply: "رد الإدارة",
    new: "جديدة",
    review: "قيد المتابعة",
    closed: "مغلقة",
  },
  en: {
    lede: "The note is saved in this browser and shown to the administration. It is not published. When a server is connected, follow-up moves to the database.",
    mine: "Your notes",
    empty: "There are no saved notes from this email.",
    sent: "The note was saved. The administration can follow it from the dashboard.",
    invalid: "The note was not saved. Check the email, subject, and text.",
    reply: "Administration reply",
    new: "New",
    review: "In follow-up",
    closed: "Closed",
  },
};

export default function VoicePage() {
  const ui = useUi();
  const { lang } = useI18n();
  const t = copy[lang];
  const { session } = useAuth();
  const { voice, sendVoice, ready } = useDesk();
  const campus = useCampus();
  const [status, setStatus] = useState("");
  const [pollNote, setPollNote] = useState("");
  const polls = campus.polls.filter((item) => item.status === "published");
  const email = session?.email ?? "";
  const mine = email ? voice.filter((item) => item.email === email) : [];
  const labels = { new: t.new, review: t.review, closed: t.closed };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const saved = sendVoice({
      email: String(data.get("email") || ""),
      subject: String(data.get("subject") || ""),
      body: String(data.get("body") || ""),
    });
    setStatus(saved ? t.sent : t.invalid);
    if (saved) event.currentTarget.reset();
  }

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ui.voiceKicker}</p>
          <h1 className="display">{ui.voiceTitle}</h1>
        </div>
        <p className="lede">{t.lede}</p>
      </header>
      <ul className="doc-list">
        {[ui.doc1, ui.doc2, ui.doc3].map((item) => (
          <li key={item}>
            <strong>{item}</strong>
            <span>{ui.docNote}</span>
          </li>
        ))}
      </ul>
      <form key={email || "guest"} className="form section" onSubmit={submit}>
        <input required name="email" placeholder={ui.emailFollow} type="email" defaultValue={email} />
        <input required name="subject" placeholder={ui.subject} maxLength={120} />
        <textarea required name="body" placeholder={ui.notePh} maxLength={1200} />
        <button className="btn" type="submit">{ui.sendBoard}</button>
        {status && <p className="note" role="status">{status}</p>}
      </form>
      <PrivacyNote />
      <section className={styles.stack}>
        <h2>{lang === "ar" ? "استطلاع رأي الطلبة" : "Student opinion poll"}</h2>
        <p className="note">{lang === "ar" ? "الاستطلاع يخص رأي الطلبة في الأنشطة والخدمات. الانتخابات تبقى ورقية في صفحتها. الصوت يُحفظ في هذا المتصفح مرة واحدة لكل بريد." : "The poll is for student opinion on activities and services. Elections stay on paper on their own page. A vote is saved once per email in this browser."}</p>
        {polls.length === 0 && <p className="muted">{lang === "ar" ? "لا يوجد استطلاع منشور حالياً." : "There is no published poll right now."}</p>}
        {polls.map((poll) => {
          const mine = email ? campus.votes.find((item) => item.pollId === poll.id && item.email === email) : undefined;
          const showResults = Boolean(mine) || !poll.open;
          return (
            <article className={styles.card} key={poll.id}>
              <h3>{poll.question[lang]}</h3>
              {poll.id === "poll-workshop" && <p className="muted">{lang === "ar" ? "استطلاع تجريبي للعرض." : "A sample poll for the preview."}</p>}
              {!session && <p className="muted">{lang === "ar" ? "الدخول كمنتسب مطلوب للتصويت." : "Member sign-in is required to vote."}</p>}
              {session?.role === "member" && poll.open && !mine && poll.options.map((option) => (
                <button key={option.id} className="btn gold" type="button" onClick={() => {
                  const result = campus.vote({ pollId: poll.id, email: session.email, optionId: option.id });
                  setPollNote(result === "saved" ? (lang === "ar" ? "حُفظ صوتك في هذا المتصفح." : "Your vote was saved in this browser.") : (lang === "ar" ? "تعذّر حفظ الصوت." : "The vote was not saved."));
                }}>{option.label[lang]}</button>
              ))}
              {showResults && poll.options.map((option) => {
                const count = campus.votes.filter((item) => item.pollId === poll.id && item.optionId === option.id).length;
                return <p key={option.id}>{option.label[lang]} · {count}</p>;
              })}
              {mine && <p className="muted">{lang === "ar" ? "صوتك محفوظ." : "Your vote is saved."}</p>}
              {!poll.open && <p className="muted">{lang === "ar" ? "الاستطلاع مغلق." : "The poll is closed."}</p>}
            </article>
          );
        })}
        {pollNote && <p className="note" role="status">{pollNote}</p>}
      </section>
      {ready && email && (
        <section className={styles.stack}>
          <h2>{t.mine}</h2>
          {mine.length === 0 && <p className="muted">{t.empty}</p>}
          {mine.map((item) => (
            <article className={styles.card} key={item.id}>
              <span className={styles.status}>{labels[item.status]}</span>
              <h3>{item.subject}</h3>
              <p>{item.body}</p>
              {item.reply && <p><strong>{t.reply}: </strong>{item.reply}</p>}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
