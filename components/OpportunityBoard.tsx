"use client";

import { useEffect, useMemo, useState } from "react";
import { ApplyPanel } from "@/components/ApplyPanel";
import { CityFilter } from "@/components/CityFilter";
import { useI18n, useUi } from "@/lib/i18n";
import { citiesFrom, cityId, cityLabel } from "@/lib/palestine-cities";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";
import styles from "@/app/opportunities/opportunities.module.css";

const demoJobs = new Set(["j1", "j2", "j3"]);

export function isTrainingJob(kind: string) {
  return /تدريب|train/i.test(kind);
}

export function OpportunityBoard({ kind }: { kind: "training" | "job" }) {
  const { lang } = useI18n();
  const t = useUi();
  const ar = lang === "ar";
  const { site } = useSite();
  const [openId, setOpenId] = useState("");
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("open");
    if (requested) setOpenId(requested);
  }, []);

  const listings = useMemo(() => site.jobs.filter((job) => isTrainingJob(job.kind) === (kind === "training")), [kind, site.jobs]);
  const cities = useMemo(() => citiesFrom(listings.map((job) => job.city), lang), [lang, listings]);

  const rows = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(lang);
    return listings.filter((job) => {
      const title = say(lang, job.title);
      const meta = `${say(lang, job.org)} · ${cityLabel(job.city, lang)}`;
      const detail = say(lang, job.detail);
      const haystack = `${title} ${meta} ${detail}`.toLocaleLowerCase(lang);
      return (!city || cityId(job.city) === city) && (!needle || haystack.includes(needle));
    });
  }, [city, lang, listings, query]);

  return (
    <section aria-labelledby="opportunity-board">
      <h2 id="opportunity-board">{kind === "training" ? (ar ? "أماكن التدريب" : "Training places") : (ar ? "الوظائف" : "Jobs")}</h2>
      <p className="muted">
        {ar
          ? "صفِّ حسب المدينة داخل فلسطين. المثال التوضيحي للعرض فقط، ولا يستقبل تقديمًا."
          : "Filter by city in Palestine. A sample listing is for display only and does not accept applications."}
      </p>
      <div className="filters">
        <input type="search" aria-label={t.searchJob} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.searchJob} />
      </div>
      <CityFilter lang={lang} cities={cities} value={city} onChange={setCity} />
      <div className={styles.list}>
        {rows.map((job) => {
          const open = openId === job.id;
          const demo = demoJobs.has(job.id);
          const title = say(lang, job.title);
          return (
            <article key={job.id} className={styles.card} id={`job-${job.id}`}>
              <h3>{title}</h3>
              <p className="muted">{say(lang, job.org)} · {cityLabel(job.city, lang)}{demo ? ` · ${t.demoItem}` : ""}</p>
              <p>{say(lang, job.detail)}</p>
              <div className={styles.actions}>
                <button className="btn" type="button" aria-expanded={open} onClick={() => setOpenId(open ? "" : job.id)}>
                  {open ? (ar ? "إخفاء التفاصيل" : "Hide details") : (ar ? "عرض التفاصيل" : "Show details")}
                </button>
              </div>
              {open && (
                <div className={styles.detail}>
                  <p>{say(lang, job.detail)}</p>
                  {demo && <p className="note">{ar ? "هذا مثال توضيحي، وليس فرصة مفتوحة للتقديم." : "This is a sample listing, not an opening that accepts applications."}</p>}
                  {!demo && <ApplyPanel kind="job" targetId={job.id} targetTitle={title} />}
                </div>
              )}
            </article>
          );
        })}
        {rows.length === 0 && <p className="note" role="status">{ar ? "لا توجد نتائج في هذه المدينة حالياً." : "There are no results in this city right now."}</p>}
      </div>
    </section>
  );
}
