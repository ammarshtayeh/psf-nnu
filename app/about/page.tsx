"use client";

import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { demoAbout } from "@/lib/demo-content";
import { useI18n, useUi } from "@/lib/i18n";

export default function AboutPage() {
  const { lang } = useI18n();
  const t = useUi();

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <BrandMark />
          <p className="kicker">{t.aboutKicker}</p>
          <h1 className="display">{t.aboutTitle}</h1>
        </div>
        <p className="lede">{t.aboutLede}</p>
      </header>
      <p className="note">{t.aboutDemo}</p>
      <div className="ledger">
        {demoAbout.map(({ title, body }, index) => (
          <article key={title.en}>
            <em>{String(index + 1).padStart(2, "0")}</em>
            <div>
              <strong>{title[lang]}</strong>
              <p>{body[lang]}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="row">
        <Link className="btn" href="/structure">{t.aboutStructure}</Link>
        <Link className="btn gold" href="/history">{lang === "ar" ? "الخط الزمني" : "Timeline"}</Link>
        <Link className="btn gold" href="/impact">{lang === "ar" ? "أثر الاتحاد" : "Union impact"}</Link>
      </p>
    </main>
  );
}
