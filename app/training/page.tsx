"use client";

import Link from "next/link";
import { OpportunityBoard } from "@/components/OpportunityBoard";
import { useI18n, useUi } from "@/lib/i18n";
import { employerListing, opportunities, registry } from "@/lib/pharmacy-directory";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import styles from "./training.module.css";
const copy = {
  ar: {
    introduction: "الفرص ودليل الصيدليات في صفحة واحدة. المثال التوضيحي للعرض فقط، والتقديم يكون على فرصة حقيقية أو من بروفايل الصيدلية.",
    resources: "أين تبحث وكيف تتقدّم؟",
    resourceHint: "التدريب الميداني جزء من الدراسة، أما الوظيفة فترتبط بمؤهلات الإعلان وترخيص المزاولة عند اشتراطه.",
    example: "مثال على إعلان توظيف منشور",
    exampleText: "صيدلي مستشفى لدى مستشفى المُطّلع في القدس. يتطلّب الإعلان مؤهلاً في الصيدلة أو دكتور صيدلة ومزاولة سارية في القدس. الموعد المنشور: 28 كانون الأول 2026. تحقّق من حالة الإعلان على موقع الجهة قبل التقديم.",
    employer: "إعلان الجهة الموظِّفة",
    directory: "دليل الصيدليات",
    directoryHint: "اختر صيدلية لفتح بروفايلها. المعلومات تظهر أولاً، والخريطة تظهر داخل البروفايل عندما تطلبها. حالة التدريب يضبطها مسؤول الموقع وليست إعلاناً من الصيدلية.",
    registry: "سجل الصيدليات لدى النقابة",
    openProfile: "افتح البروفايل",
    trainingYes: "تستقبل تدريباً",
    trainingNo: "لا تستقبل تدريباً حالياً",
    empty: "لا توجد صيدليات منشورة حالياً.",
  },
  en: {
    introduction: "Openings and the pharmacy directory are on one page. A sample listing is for display only. Applications go to a real opening or from a pharmacy profile.",
    resources: "Where to look and how to apply",
    resourceHint: "Practical placements are part of the degree. Job eligibility depends on the employer's requirements and a practice license where required.",
    example: "Example of a published job",
    exampleText: "Hospital pharmacist at Augusta Victoria Hospital, Jerusalem. The listing requires a pharmacy or PharmD degree and a valid Jerusalem practice license. Published deadline: December 28, 2026. Check the listing status with the employer before applying.",
    employer: "Employer’s listing",
    directory: "Pharmacy directory",
    directoryHint: "Choose a pharmacy to open its profile. The details appear first, and the map opens inside the profile when you ask for it. The training status is set by the site administrator, not announced by the pharmacy.",
    registry: "Syndicate pharmacy register",
    openProfile: "Open profile",
    trainingYes: "Accepting trainees",
    trainingNo: "Not accepting trainees",
    empty: "No pharmacies are currently listed.",
  },
};

export default function TrainingPage() {
  const { lang } = useI18n();
  const t = useUi();
  const c = copy[lang];
  const { rows } = usePharmacyDirectory();
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.trainingKicker}</p>
          <h1 className="display">{t.trainingTitle}</h1>
        </div>
        <p className="lede">{c.introduction}</p>
      </header>
      <div className={styles.block}>
        <OpportunityBoard />
        <div className="row">
          <Link className="btn gold" href="/pharmacy">{t.addFromOrg}</Link>
          <Link className="btn" href="/cv">{lang === "ar" ? "سيرتي الذاتية" : "My CV"}</Link>
        </div>
      </div>
      <section className={styles.block} aria-labelledby="application-resources">
        <h2 id="application-resources">{c.resources}</h2>
        <p className="muted">{c.resourceHint}</p>
        <div className={styles.resources}>
          {opportunities.map((entry) => (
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
      <section id="pharmacy-directory" className={styles.block} aria-labelledby="map-directory">
        <h2 id="map-directory">{c.directory}</h2>
        <p className="muted">{c.directoryHint}</p>
        <a className={styles.source} href={registry} target="_blank" rel="noopener noreferrer">{c.registry}</a>
        {rows.length ? (
          <div className={styles.profiles}>
            {rows.map((entry) => (
              <Link key={entry.id} className={styles.profileCard} href={`/training/${entry.id}`}>
                <span className={styles.cardMedia}>
                  <img src={entry.image} alt="" />
                  <span className={entry.acceptsTraining ? styles.trainingYes : styles.trainingNo}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="8" />
                      {entry.acceptsTraining ? <path d="m8.5 12.2 2.3 2.3 4.7-5" /> : <path d="M8 12h8" />}
                    </svg>
                    {entry.acceptsTraining ? c.trainingYes : c.trainingNo}
                  </span>
                </span>
                <span className={styles.cardBody}>
                  <h3>{entry.name[lang]}</h3>
                  <p className="muted">{entry.address[lang]}</p>
                </span>
              </Link>
            ))}
          </div>
        ) : <p className="note">{c.empty}</p>}
      </section>
    </main>
  );
}
