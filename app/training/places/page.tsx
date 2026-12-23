"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CityFilter } from "@/components/CityFilter";
import { OpportunityBoard } from "@/components/OpportunityBoard";
import { useI18n, useUi } from "@/lib/i18n";
import { citiesFrom, cityId } from "@/lib/palestine-cities";
import { employerListing, opportunities, registry } from "@/lib/pharmacy-directory";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import styles from "../training.module.css";

const copy = {
  ar: {
    introduction: "أماكن التدريب ودليل الصيدليات. صفِّ حسب المدينة، ثم افتح البروفايل. حالة التدريب يضبطها مسؤول الموقع وليست إعلاناً من الصيدلية.",
    resources: "أين تبحث عن تدريب؟",
    directory: "دليل الصيدليات",
    registry: "سجل الصيدليات لدى النقابة",
    trainingYes: "تستقبل تدريباً",
    trainingNo: "لا تستقبل تدريباً حالياً",
    empty: "لا توجد صيدليات في هذه المدينة.",
    cv: "السيرة الذاتية للتقديم",
    back: "التدريب والفرص",
  },
  en: {
    introduction: "Training places and the pharmacy directory. Filter by city, then open a profile. The training status is set by the site administrator, not announced by the pharmacy.",
    resources: "Where to look for training",
    directory: "Pharmacy directory",
    registry: "Syndicate pharmacy register",
    trainingYes: "Accepting trainees",
    trainingNo: "Not accepting trainees",
    empty: "No pharmacies in this city.",
    cv: "CV for applications",
    back: "Training and opportunities",
  },
};

export default function TrainingPlacesPage() {
  const { lang } = useI18n();
  const t = useUi();
  const c = copy[lang];
  const { rows } = usePharmacyDirectory();
  const [city, setCity] = useState("");
  const cities = useMemo(() => citiesFrom(rows.map((row) => row.city[lang] || row.city.ar), lang), [lang, rows]);
  const visible = rows.filter((row) => !city || cityId(row.city.ar) === city || cityId(row.city.en) === city);

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.trainingKicker}</p>
          <h1 className="display">{lang === "ar" ? "التدريب" : "Training"}</h1>
        </div>
        <p className="lede">{c.introduction}</p>
      </header>
      <p><Link className={styles.source} href="/training">{c.back}</Link></p>
      <div className={styles.block}>
        <OpportunityBoard kind="training" />
        <div className="row">
          <Link className="btn gold" href="/pharmacy">{t.addFromOrg}</Link>
          <Link className="btn" href="/cv">{c.cv}</Link>
        </div>
      </div>
      <section className={styles.block} aria-labelledby="application-resources">
        <h2 id="application-resources">{c.resources}</h2>
        <div className={styles.resources}>
          {opportunities.slice(0, 2).map((entry) => (
            <article key={entry.url}>
              <h3>{entry.name[lang]}</h3>
              <p className="muted">{entry.detail[lang]}</p>
              <a className={styles.source} href={entry.url} target="_blank" rel="noopener noreferrer">{entry.action[lang]}</a>
            </article>
          ))}
        </div>
      </section>
      <section id="pharmacy-directory" className={styles.block} aria-labelledby="map-directory">
        <h2 id="map-directory">{c.directory}</h2>
        <a className={styles.source} href={registry} target="_blank" rel="noopener noreferrer">{c.registry}</a>
        <CityFilter lang={lang} cities={cities} value={city} onChange={setCity} />
        {visible.length ? (
          <div className={styles.profiles}>
            {visible.map((entry) => (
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
                  <p className="muted">{entry.city[lang]} · {entry.address[lang]}</p>
                </span>
              </Link>
            ))}
          </div>
        ) : <p className="note">{c.empty}</p>}
      </section>
    </main>
  );
}
