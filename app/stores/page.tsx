"use client";

import Link from "next/link";
import { MemberGate } from "@/lib/auth";
import { demoStores } from "@/lib/demo-content";
import { useI18n, useUi } from "@/lib/i18n";

export default function StoresPage() {
  const { lang } = useI18n();
  const t = useUi();
  return (
    <MemberGate>
      <main className="shell page">
        <header className="index-hero">
          <div>
            <p className="kicker">{t.storesKicker} · {t.demoItem}</p>
            <h1 className="display">{t.storesTitle}</h1>
          </div>
          <p className="lede">{t.storesLede}</p>
        </header>
        <p className="note">{t.storesBody}</p>
        <div className="tiers">
          {demoStores.map((store) => (
            <article key={store.id}>
              <small>{store.category[lang]}</small>
              <div>
                <h2>{store.name[lang]}</h2>
                <p>{store.detail[lang]}</p>
              </div>
            </article>
          ))}
        </div>
        <p><Link className="btn" href="/discounts">{t.seeDemoDiscounts}</Link></p>
      </main>
    </MemberGate>
  );
}
