"use client";

import { useCampus } from "@/lib/campus-store";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/store";

export default function HistoryPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { site } = useSite();
  const { history, ready } = useCampus();
  const archived = site.archives.map((year) => ({
    id: `archive-${year}`,
    year,
    title: ar ? `دورة ${year}` : `${year} term`,
    body: ar ? "هذه الدورة محفوظة في أرشيف الموقع بعد بدء دورة جديدة." : "This term is kept in the site archive after a new term begins.",
  }));
  const rows = [...history.map((item) => ({ id: item.id, year: item.year, title: item.title[lang], body: item.body[lang] })), ...archived]
    .sort((a, b) => b.year.localeCompare(a.year));

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "عن الاتحاد" : "About"}</p>
          <h1 className="display">{ar ? "الخط الزمني للاتحاد" : "Union timeline"}</h1>
        </div>
        <p className="lede">{ar ? "المحطات تظهر بعد أن يعتمدها المسؤول. لا يُنشر تاريخ غير موثّق." : "Milestones appear after the administrator approves them. Undocumented history is not published."}</p>
      </header>
      {!ready && <p className="note">{ar ? "جارٍ فتح الأرشيف…" : "Opening the archive…"}</p>}
      {ready && rows.length === 0 && <p className="note">{ar ? "لا توجد محطات منشورة بعد. الإدارة تضيفها من لوحة المنصة." : "No milestones are published yet. The administration adds them from the platform desk."}</p>}
      <ol className="timeline">
        {rows.map((item) => (
          <li key={item.id}>
            <em>{item.year}</em>
            <div>
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
