"use client";

import Link from "next/link";
import { useI18n, useUi } from "@/lib/i18n";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";

export default function ExchangePage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  const committee = site.committees.find((item) => item.slug === "exchange");
  const steps = [
    [t.step1, t.step1b],
    [t.step2, t.step2b],
    [t.step3, t.step3b],
  ];
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.trainingKicker} · {t.demoItem}</p>
          <h1 className="display">{t.exchangeKicker}</h1>
        </div>
        <p className="lede">{t.exchangeLede}</p>
      </header>
      <p><Link href="/training">{lang === "ar" ? "التدريب والفرص" : "Training and opportunities"}</Link></p>
      <ol className="steps">
        {steps.map(([title, text], index) => (
          <li key={title}>
            <em>{String(index + 1).padStart(2, "0")}</em>
            <div><h2>{title}</h2><p>{text}</p></div>
          </li>
        ))}
      </ol>
      {committee && (
        <section className="section">
          <h2 className="display">{t.exchangeForms}</h2>
          <div className="grid-2">
            {committee.forms.map((form) => (
              <article key={form.id} className="panel">
                <h3>{say(lang, form.title)}</h3>
                <p>{say(lang, form.detail)}</p>
              </article>
            ))}
          </div>
          {committee.forms.length === 0 && <p className="note">{t.noForms}</p>}
          <p><Link className="btn" href="/committees/exchange">{t.exchangeGate}</Link></p>
        </section>
      )}
    </main>
  );
}
