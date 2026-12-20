"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { isDemoNews } from "@/lib/content";
import { useI18n, useUi } from "@/lib/i18n";
import { newsImage } from "@/lib/news-media";
import { say } from "@/lib/ui";
import { isPublished } from "@/lib/publish";
import { useSite } from "@/lib/store";
import { ShareActions } from "@/components/ShareActions";
import styles from "../news.module.css";

export default function NewsArticlePage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { lang } = useI18n();
  const t = useUi();
  const { site, ready } = useSite();
  const index = site.news.findIndex((item) => item.id === id);
  const found = index >= 0 ? site.news[index] : null;
  const article = found && isPublished(found) ? found : null;

  useEffect(() => {
    if (!article) return;
    const apply = () => { document.title = `${say(lang, article.title)} | PSF-NNU`; };
    apply();
    const timer = window.setTimeout(apply, 500);
    return () => window.clearTimeout(timer);
  }, [article, lang]);

  return (
    <main className={`shell page ${styles.news}`}>
      <p><Link href="/news">{lang === "ar" ? "العودة إلى الأخبار" : "Back to news"}</Link></p>
      {!ready && <p className="note">{lang === "ar" ? "جارٍ فتح الخبر…" : "Opening the article…"}</p>}
      {ready && !article && (
        <p className="note" role="status">{lang === "ar" ? "هذا الخبر غير موجود في القائمة الحالية." : "This article is not in the current list."}</p>
      )}
      {article && (
        <article className="edition-lead">
          {isDemoNews(article) && <p className="note">{t.newsDemo}</p>}
          <img className={styles.hero} src={newsImage(index)} alt="" />
          <small>{say(lang, article.tag)} · {say(lang, article.date)}</small>
          <h1 className="display">{say(lang, article.title)}</h1>
          <p>{say(lang, article.body)}</p>
          <ShareActions text={say(lang, article.title)} path={`/news/${article.id}`} />
        </article>
      )}
    </main>
  );
}
