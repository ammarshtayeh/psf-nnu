"use client";

import Link from "next/link";
import { demoBoard, demoCommitteeHeads } from "@/lib/demo-content";
import { useI18n, useUi } from "@/lib/i18n";
import { say } from "@/lib/ui";
import { useSite } from "@/lib/store";

export default function StructurePage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site } = useSite();
  // A new term deliberately clears people; the preview must not undo that reset.
  const firstTerm = site.archives.length === 0;
  const board = site.board.map((item) => ({
    item,
    demo: firstTerm && item.name === "يُعلَن بعد الاعتماد" ? demoBoard[item.role] : undefined,
  }));
  const committees = site.committees.map((item) => ({
    item,
    demo: firstTerm && item.head.name === "غير منشور" ? demoCommitteeHeads[item.slug] : undefined,
  }));
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{lang === "ar" ? `الهيكل · ${site.year}` : `Structure · ${site.year}`}</p>
          <h1 className="display">{t.structureTitle}</h1>
        </div>
      </header>
      {(board.some(({ demo }) => demo) || committees.some(({ demo }) => demo)) && (
        <p className="note">{t.structureDemo}</p>
      )}
      <ol className="roster">
        {board.map(({ item: person, demo }, index) => (
          <li key={person.role}>
            <em>{String(index + 1).padStart(2, "0")}</em>
            <strong>{say(lang, person.role)}</strong>
            <span>{demo ? `${demo[lang]} · ${t.demoName}` : say(lang, person.name)}</span>
          </li>
        ))}
      </ol>
      <h2 className="display">{t.committeesTitle}</h2>
      <nav className="directory">
        {committees.map(({ item, demo }) => (
          <Link key={item.slug} href={`/committees/${item.slug}`}>
            <strong>{say(lang, item.name)}</strong>
            <span>{say(lang, item.head.role)}</span>
            <em>{demo ? `${demo[lang]} · ${t.demoName}` : say(lang, item.head.name)}</em>
          </Link>
        ))}
      </nav>
      <section className="section">
        <h2 className="display">{t.memory}</h2>
        {site.archives.length === 0 ? (
          <p className="note">{t.noArchives}</p>
        ) : (
          site.archives.map((year) => <p key={year}>{t.termOf} {year}</p>)
        )}
      </section>
    </main>
  );
}
