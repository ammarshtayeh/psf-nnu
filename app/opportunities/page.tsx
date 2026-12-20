"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n, useUi } from "@/lib/i18n";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";

const kinds = ["all", "training", "job", "exchange", "volunteer"] as const;

export default function OpportunitiesPage() {
  const { lang } = useI18n();
  const t = useUi();
  const ar = lang === "ar";
  const { site } = useSite();
  const [kind, setKind] = useState<(typeof kinds)[number]>("all");
  const labels = {
    all: ar ? "الكل" : "All",
    training: ar ? "تدريب" : "Training",
    job: ar ? "عمل" : "Work",
    exchange: ar ? "تبادل" : "Exchange",
    volunteer: ar ? "تطوع" : "Volunteering",
  };

  const rows = useMemo(() => {
    const jobs = site.jobs.map((job) => ({
      id: job.id,
      kind: /تدريب|train/i.test(job.kind) ? "training" as const : "job" as const,
      title: say(lang, job.title),
      meta: `${say(lang, job.org)} · ${say(lang, job.city)}`,
      detail: say(lang, job.detail),
      href: "/training",
      demo: ["j1", "j2", "j3"].includes(job.id),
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
    ].filter((item) => kind === "all" || item.kind === kind);
  }, [ar, kind, lang, site.jobs]);

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "الفرص" : "Opportunities"}</p>
          <h1 className="display">{ar ? "لوحة فرص الطلبة" : "Student opportunities board"}</h1>
        </div>
        <p className="lede">{ar ? "التدريب والعمل والتبادل والتطوع في مكان واحد. الإعلان الموسوم مثالاً توضيحياً ليس فرصة مفتوحة للتقديم." : "Training, work, exchange, and volunteering in one place. A listing marked as a demo is not an open application."}</p>
      </header>
      <div className="row">
        {kinds.map((item) => (
          <button key={item} className={item === kind ? "btn" : "btn gold"} type="button" onClick={() => setKind(item)}>{labels[item]}</button>
        ))}
      </div>
      <div className="ledger section">
        {rows.map((item, index) => (
          <article key={item.id}>
            <em>{String(index + 1).padStart(2, "0")}</em>
            <div>
              <strong>{item.title}</strong>
              <p className="muted">{item.meta}{item.demo ? ` · ${t.demoItem}` : ""}</p>
              <p>{item.detail}</p>
              <Link href={item.href}>{ar ? "افتح المسار" : "Open the path"}</Link>
            </div>
          </article>
        ))}
      </div>
      <p><Link className="btn" href="/training">{ar ? "دليل الصيدليات والتدريب" : "Pharmacy directory and training"}</Link></p>
    </main>
  );
}
