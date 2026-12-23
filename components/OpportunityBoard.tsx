"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ApplyPanel } from "@/components/ApplyPanel";
import { useI18n, useUi } from "@/lib/i18n";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";
import styles from "@/app/opportunities/opportunities.module.css";

const kinds = ["all", "training", "job", "exchange", "volunteer"] as const;
const demoJobs = new Set(["j1", "j2", "j3"]);

export function OpportunityBoard() {
  const { lang } = useI18n();
  const t = useUi();
  const ar = lang === "ar";
  const { site } = useSite();
  const [kind, setKind] = useState<(typeof kinds)[number]>("all");
  const [openId, setOpenId] = useState("");
  const [query, setQuery] = useState("");
  const labels = {
    all: ar ? "الكل" : "All",
    training: ar ? "تدريب" : "Training",
    job: ar ? "عمل" : "Work",
    exchange: ar ? "تبادل" : "Exchange",
    volunteer: ar ? "تطوع" : "Volunteering",
  };

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("open");
    if (requested) setOpenId(requested);
  }, []);

  const rows = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(lang);
    const jobs = site.jobs.map((job) => ({
      id: job.id,
      kind: /تدريب|train/i.test(job.kind) ? "training" as const : "job" as const,
      title: say(lang, job.title),
      meta: `${say(lang, job.org)} · ${say(lang, job.city)}`,
      detail: say(lang, job.detail),
      href: "",
      demo: demoJobs.has(job.id),
    }));
    return [
      ...jobs,
      {
        id: "exchange",
        kind: "exchange" as const,
        title: ar ? "التبادل الطلابي" : "Student exchange",
        meta: "IPSF",
        detail: ar ? "الشروط والمواعيد ونموذج الاهتمام موجودة في صفحة التبادل. لا يوجد شاغر معلن من هذه اللوحة." : "Requirements, dates, and the interest form are on the exchange page. This board does not announce an open seat.",
        href: "/exchange",
        demo: false,
      },
      {
        id: "volunteer",
        kind: "volunteer" as const,
        title: ar ? "مبادرات التطوع" : "Volunteering initiatives",
        meta: ar ? "الأنشطة الإنسانية" : "Humanitarian activities",
        detail: ar ? "الانضمام يتم عبر نموذج اللجنة بعد نشر المبادرة. الصفحة تعرض المسار ولا تعلن مقعداً مفتوحاً." : "Joining uses the committee form after an initiative is published. This page shows the path and does not announce an open seat.",
        href: "/committees/humanitarian",
        demo: false,
      },
    ].filter((item) => {
      const matchesKind = kind === "all" || item.kind === kind;
      const haystack = `${item.title} ${item.meta} ${item.detail}`.toLocaleLowerCase(lang);
      return matchesKind && (!needle || haystack.includes(needle));
    });
  }, [ar, kind, lang, query, site.jobs]);

  return (
    <section aria-labelledby="opportunity-board">
      <h2 id="opportunity-board">{ar ? "الفرص" : "Openings"}</h2>
      <p className="muted">{ar ? "اختر نوع الفرصة لتظهر بطاقاتها هنا. المثال التوضيحي للعرض فقط، ولا يستقبل تقديمًا." : "Choose an opportunity type to show its cards here. A sample listing is for display only and does not accept applications."}</p>
      <div className="filters">
        <input type="search" aria-label={t.searchJob} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.searchJob} />
      </div>
      <div className={styles.tabs} role="tablist" aria-label={ar ? "نوع الفرصة" : "Opportunity type"}>
        {kinds.map((item) => (
          <button key={item} className={styles.tab} type="button" role="tab" aria-selected={item === kind} onClick={() => setKind(item)}>
            {labels[item]}
          </button>
        ))}
      </div>
      <div className={styles.list} role="tabpanel">
        {rows.map((item) => {
          const open = openId === item.id;
          const canApply = (item.kind === "training" || item.kind === "job") && !item.demo;
          return (
            <article key={item.id} className={styles.card} id={`job-${item.id}`}>
              <h3>{item.title}</h3>
              <p className="muted">{item.meta}{item.demo ? ` · ${t.demoItem}` : ""}</p>
              <p>{item.detail}</p>
              <div className={styles.actions}>
                <button className="btn" type="button" aria-expanded={open} onClick={() => setOpenId(open ? "" : item.id)}>
                  {open ? (ar ? "إخفاء التفاصيل" : "Hide details") : (ar ? "عرض التفاصيل" : "Show details")}
                </button>
                {item.href && <Link className="btn gold" href={item.href}>{ar ? "افتح الصفحة" : "Open the page"}</Link>}
              </div>
              {open && (
                <div className={styles.detail}>
                  <p>{item.detail}</p>
                  {item.demo && <p className="note">{ar ? "هذا مثال توضيحي، وليس فرصة مفتوحة للتقديم." : "This is a sample listing, not an opening that accepts applications."}</p>}
                  {canApply && <ApplyPanel kind="job" targetId={item.id} targetTitle={item.title} />}
                </div>
              )}
            </article>
          );
        })}
        {rows.length === 0 && <p className="note" role="status">{ar ? "لا توجد فرص في هذا التصنيف حالياً." : "There are no openings in this category right now."}</p>}
      </div>
    </section>
  );
}
