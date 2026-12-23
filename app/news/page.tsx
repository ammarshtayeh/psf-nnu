"use client";

import Link from "next/link";
import { isDemoNews } from "@/lib/content";
import { useI18n, useUi } from "@/lib/i18n";
import { newsImage } from "@/lib/news-media";
import { say } from "@/lib/ui";
import { publishedNews } from "@/lib/publish";
import { useSite } from "@/lib/store";
import styles from "./news.module.css";

export default function NewsPage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  const articles = publishedNews(site.news);
  return (
    <main className={`shell page ${styles.news}`}>
      <header className="index-hero">
        <div>
          <p className="kicker">{t.newsKicker}</p>
          <h1 className="display">{t.newsTitle}</h1>
        </div>
        <p><Link href="/news/archive">{lang === "ar" ? "أرشيف الأخبار حسب الشهر" : "News archive by month"}</Link></p>
      </header>
      {articles.some(isDemoNews) && <p className="note">{t.newsDemo}</p>}
      <div className="edition">
        {articles.map((item, index) => (
          <article key={item.id} className={`${styles.item} ${index === 0 ? "edition-lead" : ""}`}>
            <img className={styles.thumb} src={newsImage(index)} alt="" />
            <div className={styles.copy}>
              <small>{say(lang, item.tag)} · {say(lang, item.date)}</small>
              <h2><Link href={`/news/${item.id}`}>{say(lang, item.title)}</Link></h2>
              <p>{say(lang, item.body)}</p>
              <p><Link href={`/news/${item.id}`}>{lang === "ar" ? "اقرأ الخبر" : "Read the article"}</Link></p>
            </div>
          </article>
        ))}
      </div>
      {articles.length === 0 && <p className="note">{t.noNews}</p>}
    </main>
  );
}
