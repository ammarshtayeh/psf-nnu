"use client";

import Link from "next/link";
import { demoStores } from "@/lib/demo-content";
import { useI18n, useUi } from "@/lib/i18n";
import styles from "./discounts.module.css";

export default function DiscountsPage() {
  const { lang } = useI18n();
  const t = useUi();
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.discountsKicker} · {t.demoItem}</p>
          <h1 className="display">{t.discountsTitle}</h1>
        </div>
        <p className="lede">{t.discountsLede}</p>
      </header>
      <p className="note">{t.discountsBody}</p>
      <div className={styles.grid}>
        {demoStores.map((store) => (
          <article key={store.id} className={styles.card}>
            <small>{store.category[lang]}</small>
            <h2>{store.name[lang]}</h2>
            <p className={styles.offer}>{store.offer[lang]}</p>
            <p className="muted">{store.terms[lang]}</p>
          </article>
        ))}
      </div>
      <p><Link className="btn" href="/stores">{t.seeDemoStores}</Link></p>
    </main>
  );
}
