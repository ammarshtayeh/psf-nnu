"use client";

import Link from "next/link";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { ShareActions } from "@/components/ShareActions";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { downloadEvent } from "@/lib/share";
import styles from "@/components/desk.module.css";

const copy = {
  ar: {
    kicker: "الأنشطة · تجريبي",
    title: "مركز الفعاليات",
    lede: "مواعيد تجريبية للعرض. التسجيل يُفتح من الإدارة بعد اعتماد البرنامج، والبطاقة تصدر بعد التسجيل.",
    loading: "جارٍ تحميل التقويم…",
    empty: "لا توجد مواعيد في التقويم حالياً.",
    lecture: "محاضرة",
    workshop: "ورشة",
    activity: "نشاط",
    conference: "مؤتمر",
  },
  en: {
    kicker: "Activities · sample",
    title: "Events hub",
    lede: "Sample dates for the preview. Registration opens from the administration after the program is approved, and the pass is issued after registration.",
    loading: "Loading the calendar…",
    empty: "There are no dates on the calendar yet.",
    lecture: "Lecture",
    workshop: "Workshop",
    activity: "Activity",
    conference: "Conference",
  },
};

export default function CalendarPage() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { events, ready } = useDesk();
  const rows = [...events].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.kicker}</p>
          <h1 className="display">{t.title}</h1>
        </div>
        <p className="lede">{t.lede}</p>
      </header>
      {!ready && <PageSkeleton />}
      {ready && rows.length === 0 && <p className="note">{t.empty}</p>}
      {ready && rows.map((item) => (
        <article className={styles.row} key={item.id}>
          <p className={styles.when}>
            <time dateTime={`${item.date}T${item.time}`}>{item.date}</time>
            <br />
            {item.time}
          </p>
          <div>
            <span className={styles.status}>{t[item.kind]}</span>
            <h2><Link href={`/calendar/${item.id}`}>{item.title[lang]}</Link></h2>
            <p className="muted">{item.place[lang]}</p>
            <p>{item.detail[lang]}</p>
            <p><Link href={`/calendar/${item.id}`}>{lang === "ar" ? "تفاصيل الفعالية" : "Event details"}</Link></p>
            <ShareActions
              text={`${item.title[lang]} · ${item.date} ${item.time}`}
              path="/calendar"
              onCalendar={() => downloadEvent(item, lang)}
            />
          </div>
        </article>
      ))}
    </main>
  );
}
