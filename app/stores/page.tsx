"use client";

import Link from "next/link";
import { demoStores } from "@/lib/demo-content";
import { useI18n, useUi } from "@/lib/i18n";
import styles from "../discounts/discounts.module.css";

export default function StoresPage() {
  const { lang } = useI18n();
  const t = useUi();
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.storesKicker} · {t.demoItem}</p>
          <h1 className="display">{t.storesTitle}</h1>
        </div>
        <p className="lede">{t.storesLede}</p>
      </header>
      <p className="note">{t.storesBody}</p>
      <div className={styles.grid}>
        {demoStores.map((store) => (
          <article key={store.id} className={styles.card}>
            <small>{store.category[lang]}</small>
            <h2>{store.name[lang]}</h2>
            <p className="muted">{store.detail[lang]}</p>
          </article>
        ))}
      </div>
      <p><Link className="btn" href="/discounts">{t.seeDemoDiscounts}</Link></p>
    </main>
  );
}
