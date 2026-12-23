"use client";

import Link from "next/link";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { publishedNews } from "@/lib/publish";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";

function todayStamp() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function WeekStrip() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { site } = useSite();
  const desk = useDesk();
  const today = todayStamp();
  const event = [...desk.events]
    .filter((item) => item.date >= today)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))[0];
  const news = publishedNews(site.news)[0];
  const library = [...desk.library].sort((a, b) => b.date.localeCompare(a.date))[0];

  return (
    <section className="week-strip" aria-label={ar ? "هذا الأسبوع" : "This week"}>
      <div className="frame">
        <header className="journal-head">
          <div>
            <p className="eyebrow">{ar ? "للطالب" : "For students"}</p>
            <h2>{ar ? "هذا الأسبوع" : "This week"}</h2>
          </div>
          <Link href="/guide">{ar ? "دليل السنة الأولى" : "First-year guide"}</Link>
        </header>
        <div className="today-grid">
          <article>
            <small>{ar ? "أقرب فعالية" : "Next event"}</small>
            <strong>{event ? event.title[lang] : ar ? "لا توجد فعالية قادمة" : "No upcoming event"}</strong>
            <span>{event ? `${event.date} · ${event.time}` : ar ? "التقويم بلا موعد قادم" : "The calendar has no upcoming date"}</span>
            <Link href={event ? `/calendar/${event.id}` : "/calendar"}>{ar ? "مركز الفعاليات" : "Events hub"}</Link>
          </article>
          <article>
            <small>{ar ? "آخر خبر" : "Latest news"}</small>
            <strong>{news ? say(lang, news.title) : ar ? "لا يوجد خبر منشور" : "No published news"}</strong>
            <span>{news ? say(lang, news.date) : ar ? "الأخبار تظهر بعد الاعتماد" : "News appears after approval"}</span>
            <Link href={news ? `/news/${news.id}` : "/news"}>{ar ? "اقرأ الخبر" : "Read the news"}</Link>
          </article>
          <article>
            <small>{ar ? "موعد المكتبة" : "Library date"}</small>
            <strong>{library ? library.title[lang] : ar ? "لا توجد مادة" : "No library item"}</strong>
            <span>{library ? library.date : ar ? "المكتبة فارغة حالياً" : "The library is empty"}</span>
            <Link href="/library">{ar ? "مركز المعرفة" : "Knowledge hub"}</Link>
          </article>
        </div>
        <p className="note">{ar ? "المواعيد والمواد الحالية للعرض، إلى أن يعتمد الاتحاد البرنامج." : "The current dates and materials are for preview until the federation approves the program."}</p>
      </div>
    </section>
  );
}
