"use client";

import Link from "next/link";
import { MemberGate } from "@/lib/auth";
import { demoStores } from "@/lib/demo-content";
import { useI18n, useUi } from "@/lib/i18n";

export default function DiscountsPage() {
  const { lang } = useI18n();
  const t = useUi();
  return (
    <MemberGate>
      <main className="shell page">
        <header className="index-hero">
          <div>
            <p className="kicker">{t.discountsKicker} · {t.demoItem}</p>
            <h1 className="display">{t.discountsTitle}</h1>
          </div>
          <p className="lede">{t.discountsLede}</p>
        </header>
        <p className="note">{t.discountsBody}</p>
        <div className="tiers">
          {demoStores.map((store) => (
            <article key={store.id}>
              <small>{store.name[lang]}</small>
              <div>
                <h2>{store.offer[lang]}</h2>
                <p>{store.terms[lang]}</p>
              </div>
            </article>
          ))}
        </div>
        <p><Link className="btn" href="/stores">{t.seeDemoStores}</Link></p>
      </main>
    </MemberGate>
  );
}
