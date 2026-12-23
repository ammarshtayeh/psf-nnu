"use client";

import Link from "next/link";
import { isDemoNews } from "@/lib/content";
import { useI18n, useUi } from "@/lib/i18n";
import { newsMonthKey, newsMonthLabel } from "@/lib/news-month";
import { publishedNews } from "@/lib/publish";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";

export default function NewsArchivePage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  const articles = publishedNews(site.news);
  const groups = new Map<string, typeof articles>();
  for (const item of articles) {
    const key = newsMonthKey(`${item.date} ${say(lang, item.date)}`);
    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }
  const ordered = [...groups.entries()].sort((a, b) => {
    if (a[0] === "undated") return 1;
    if (b[0] === "undated") return -1;
    return b[0].localeCompare(a[0]);
  });

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.newsKicker}</p>
          <h1 className="display">{lang === "ar" ? "أرشيف الأخبار" : "News archive"}</h1>
        </div>
        <p className="lede">{lang === "ar" ? "الأخبار المنشورة مرتبة حسب الشهر، حتى تبقى الأخبار القديمة في مكانها." : "Published news grouped by month, so older articles stay easy to find."}</p>
      </header>
      {articles.some(isDemoNews) && <p className="note">{t.newsDemo}</p>}
      {ordered.map(([key, items]) => (
        <section className="archive-month" key={key}>
          <h2>{newsMonthLabel(key, lang)}</h2>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <small>{say(lang, item.tag)} · {say(lang, item.date)}</small>
                <Link href={`/news/${item.id}`}>{say(lang, item.title)}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {articles.length === 0 && <p className="note">{t.noNews}</p>}
      <p><Link href="/news">{lang === "ar" ? "العودة إلى الأخبار" : "Back to news"}</Link></p>
    </main>
  );
}
