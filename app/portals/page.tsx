"use client";

import Link from "next/link";
import { portals } from "@/lib/content";
import { committeeCopy, gateCopy, useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/store";

const groups = ["union", "committees", "opportunities"] as const;

export default function PortalsPage() {
  const { site } = useSite();
  const { lang, t } = useI18n();
  const cards = [
    ...portals.map((item) => {
      const copy = gateCopy(item.href, lang, [item.title, item.text]);
      return { href: item.href, ...copy };
    }),
    ...site.committees.map((item) => {
      const copy = committeeCopy(item.slug, lang, [item.name, item.summary]);
      return { href: `/committees/${item.slug}`, group: "committees" as const, ...copy };
    }),
  ];

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.portalsKicker}</p>
          <h1 className="display">{t.portalsTitle}</h1>
        </div>
        <p className="lede">{t.portalsLede}</p>
      </header>
      {groups.map((group) => (
        <section className="group" key={group}>
          <h2 className="display">{t[group]}</h2>
          <div className="portal-grid">
            {cards.filter((card) => card.group === group).map((card, index) => (
              <Link className="gate" href={card.href} key={card.href}>
                <span className="gate-top"><span>{String(index + 1).padStart(2, "0")}</span><span>{lang === "ar" ? "←" : "→"}</span></span>
                <strong>{card.title}</strong>
                <p>{card.text}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
