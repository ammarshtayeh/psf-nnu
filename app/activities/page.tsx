"use client";

import Link from "next/link";
import { useState } from "react";
import { useUi } from "@/lib/i18n";
import { say } from "@/lib/ui";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/store";

export default function ActivitiesPage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  const [slug, setSlug] = useState("all");
  const photos = site.committees
    .filter((item) => slug === "all" || item.slug === slug)
    .flatMap((item) => item.photos.map((photo) => ({ ...photo, committee: say(lang, item.name), href: `/committees/${item.slug}` })));
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.activitiesKicker}</p>
          <h1 className="display">{t.activitiesTitle}</h1>
        </div>
        <p className="lede">{t.activitiesLede}</p>
      </header>
      <select value={slug} onChange={(e) => setSlug(e.target.value)}>
        <option value="all">{t.allCommittees}</option>
        {site.committees.map((item) => (
          <option key={item.slug} value={item.slug}>{say(lang, item.name)}</option>
        ))}
      </select>
      <div className="grid-3 section">
        {photos.map((photo) => (
          <Link key={photo.id} href={photo.href} className={`shot tone-${photo.tone}`}>
            <div className="mark" />
            <strong>{say(lang, photo.title)}</strong>
            <span className="muted">{photo.committee}</span>
          </Link>
        ))}
      </div>
      {photos.length === 0 && <p className="note">{t.noPhotos}</p>}
    </main>
  );
}
