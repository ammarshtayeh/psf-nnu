"use client";

import Link from "next/link";
import { OpportunityBoard } from "@/components/OpportunityBoard";
import { useI18n, useUi } from "@/lib/i18n";
import { employerListing, opportunities } from "@/lib/pharmacy-directory";
import styles from "../training.module.css";

const copy = {
  ar: {
    introduction: "إعلانات الوظائف مع تصفية حسب المدينة داخل فلسطين. المثال التوضيحي للعرض فقط.",
    resources: "أين تبحث عن عمل؟",
    example: "مثال على إعلان توظيف منشور",
    exampleText: "صيدلي مستشفى لدى مستشفى المُطّلع في القدس. يتطلّب الإعلان مؤهلاً في الصيدلة أو دكتور صيدلة ومزاولة سارية في القدس. الموعد المنشور: 28 كانون الأول 2026. تحقّق من حالة الإعلان على موقع الجهة قبل التقديم.",
    employer: "إعلان الجهة الموظِّفة",
    cv: "السيرة الذاتية للتقديم",
    back: "التدريب والفرص",
  },
  en: {
    introduction: "Job listings with a city filter for Palestine. A sample listing is for display only.",
    resources: "Where to look for work",
    example: "Example of a published job",
    exampleText: "Hospital pharmacist at Augusta Victoria Hospital, Jerusalem. The listing requires a pharmacy or PharmD degree and a valid Jerusalem practice license. Published deadline: December 28, 2026. Check the listing status with the employer before applying.",
    employer: "Employer’s listing",
    cv: "CV for applications",
    back: "Training and opportunities",
  },
};

export default function JobsPage() {
  const { lang } = useI18n();
  const t = useUi();
  const c = copy[lang];
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.trainingKicker}</p>
          <h1 className="display">{lang === "ar" ? "الوظائف" : "Jobs"}</h1>
        </div>
        <p className="lede">{c.introduction}</p>
      </header>
      <p><Link className={styles.source} href="/training">{c.back}</Link></p>
      <div className={styles.block}>
        <OpportunityBoard kind="job" />
        <div className="row">
          <Link className="btn gold" href="/pharmacy">{t.addFromOrg}</Link>
          <Link className="btn" href="/cv">{c.cv}</Link>
        </div>
      </div>
      <section className={styles.block} aria-labelledby="job-resources">
        <h2 id="job-resources">{c.resources}</h2>
        <div className={styles.resources}>
          {opportunities.slice(2).map((entry) => (
            <article key={entry.url}>
              <h3>{entry.name[lang]}</h3>
              <p className="muted">{entry.detail[lang]}</p>
              <a className={styles.source} href={entry.url} target="_blank" rel="noopener noreferrer">{entry.action[lang]}</a>
            </article>
          ))}
        </div>
        <aside className={`note ${styles.example}`}>
          <strong>{c.example}</strong>
          <p>{c.exampleText}</p>
          <a className={styles.source} href={employerListing} target="_blank" rel="noopener noreferrer">{c.employer}</a>
        </aside>
      </section>
    </main>
  );
}
