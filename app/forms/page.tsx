"use client";

import Link from "next/link";
import { useI18n, useUi } from "@/lib/i18n";
import { say } from "@/lib/ui";
import { useSite } from "@/lib/store";

export default function FormsPage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  const committees = site.committees.filter((item) => item.forms.length > 0);
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.formsKicker}</p>
          <h1 className="display">{t.formsTitle}</h1>
        </div>
        <p className="lede">{t.formsLede}</p>
      </header>
      {committees.map((committee) => (
        <section key={committee.slug} className="section">
          <h2 className="display">{say(lang, committee.name)}</h2>
          <div className="directory">
            {committee.forms.map((form) => (
              <Link key={form.id} href={`/committees/${committee.slug}`}>
                <strong>{say(lang, form.title)}</strong>
                <span>{say(lang, form.detail)}</span>
                <em>{t.openCommittee}</em>
              </Link>
            ))}
          </div>
        </section>
      ))}
      {committees.length === 0 && <p className="note">{t.noForms}</p>}
    </main>
  );
}
