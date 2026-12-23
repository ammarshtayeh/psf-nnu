"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { isTrainingJob } from "@/components/OpportunityBoard";
import { useI18n, useUi } from "@/lib/i18n";
import { useSite } from "@/lib/store";
import styles from "./training.module.css";

const copy = {
  ar: {
    introduction: "اختر القسم: التبادل الطلابي، الوظائف، أو التدريب. السيرة الذاتية تُنشأ أو تُرفق داخل مسار التقديم.",
    exchange: "التبادل الطلابي",
    exchangeText: "مسار التبادل وشروطه ونماذجه في صفحة مستقلة.",
    jobs: "الوظائف",
    jobsText: "إعلانات العمل مع تصفية حسب المدينة داخل فلسطين.",
    training: "التدريب",
    trainingText: "أماكن التدريب ودليل الصيدليات مع تصفية حسب المدينة.",
    cv: "السيرة الذاتية للتقديم",
    open: "افتح القسم",
  },
  en: {
    introduction: "Choose a section: student exchange, jobs, or training. The CV is built or uploaded inside the application flow.",
    exchange: "Student exchange",
    exchangeText: "The exchange path, requirements, and forms are on their own page.",
    jobs: "Jobs",
    jobsText: "Job listings with a city filter for Palestine.",
    training: "Training",
    trainingText: "Training places and the pharmacy directory, with a city filter.",
    cv: "CV for applications",
    open: "Open section",
  },
};

export default function TrainingHubPage() {
  const { lang } = useI18n();
  const t = useUi();
  const c = copy[lang];
  const router = useRouter();
  const { site } = useSite();

  useEffect(() => {
    const open = new URLSearchParams(window.location.search).get("open");
    if (!open) return;
    const job = site.jobs.find((item) => item.id === open);
    const path = job && !isTrainingJob(job.kind) ? "/training/jobs" : "/training/places";
    router.replace(`${path}?open=${encodeURIComponent(open)}`);
  }, [router, site.jobs]);

  const sections = [
    ["/exchange", c.exchange, c.exchangeText],
    ["/training/jobs", c.jobs, c.jobsText],
    ["/training/places", c.training, c.trainingText],
  ] as const;

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.trainingKicker}</p>
          <h1 className="display">{t.trainingKicker}</h1>
        </div>
        <p className="lede">{c.introduction}</p>
      </header>
      <div className={styles.hub}>
        {sections.map(([href, title, text]) => (
          <Link key={href} className={styles.hubCard} href={href}>
            <h2>{title}</h2>
            <p className="muted">{text}</p>
            <span>{c.open}</span>
          </Link>
        ))}
      </div>
      <p className={styles.block}>
        <Link className="btn" href="/cv">{c.cv}</Link>
      </p>
    </main>
  );
}
