"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Item, Stagger } from "@/components/Reveal";
import { useI18n, useUi } from "@/lib/i18n";
import { say } from "@/lib/ui";
import { useSite } from "@/lib/store";

export default function CommitteePage() {
  const params = useParams<{ slug: string }>();
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  const committee = site.committees.find((item) => item.slug === params.slug);

  if (!committee) {
    return (
      <main className="shell page">
        <h1 className="display">{t.missing}</h1>
        <Link href="/portals">{t.backPortals}</Link>
      </main>
    );
  }

  return (
    <main className="shell page">
      <p className="kicker">{committee.kicker} · {site.year}</p>
      <h1 className="display">{say(lang, committee.name)}</h1>
      <div className="grid-2">
        <article className="panel head-card">
          <div className="mark" />
          <p className="kicker">{say(lang, committee.head.role)}</p>
          <h2 className="display">{say(lang, committee.head.name)}</h2>
          <p>{say(lang, committee.about)}</p>
        </article>
        <div>
          <h2 className="display">{t.photos}</h2>
          <Stagger>
            <div className="grid-2">
              {committee.photos.map((photo) => (
                <Item key={photo.id} className={`shot tone-${photo.tone}`}>
                  <div className="mark" />
                  <strong>{say(lang, photo.title)}</strong>
                  <span className="muted">{photo.caption}</span>
                </Item>
              ))}
            </div>
          </Stagger>
          {committee.photos.length === 0 && <p className="note">{t.noCommitteePhotos}</p>}
        </div>
      </div>
      <section className="section">
        <h2 className="display">{t.committeeForms}</h2>
        <div className="grid-2">
          {committee.forms.map((form) => (
            <article key={form.id} className="panel">
              <span className="chip">{t.formChip}</span>
              <h3>{say(lang, form.title)}</h3>
              <p className="muted">{say(lang, form.detail)}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
