"use client";

import { useI18n, useUi } from "@/lib/i18n";
import { say } from "@/lib/ui";
import { useSite } from "@/lib/store";

export default function PartnersPage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.partnersKicker}</p>
          <h1 className="display">{t.partnersTitle}</h1>
        </div>
        <p className="lede">{t.partnersLede}</p>
      </header>
      <div className="tiers">
        {site.partners.map((partner) => (
          <article key={partner.id}>
            <small>{say(lang, partner.tier)}</small>
            <div>
              <h2>{say(lang, partner.name)}</h2>
              <p>{say(lang, partner.note)}</p>
            </div>
          </article>
        ))}
      </div>
      <p><a className="btn" href="/contact">{t.startTalk}</a></p>
    </main>
  );
}
