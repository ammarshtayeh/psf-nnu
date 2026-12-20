"use client";

import { useUi } from "@/lib/i18n";

export default function ElectionsPage() {
  const t = useUi();
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.electionsKicker} · {t.demoItem}</p>
          <h1 className="display">{t.electionsTitle}</h1>
        </div>
        <p className="lede">{t.electionsLede}</p>
      </header>
      <p className="note">{t.electionsDemo}</p>
      <ol className="sheet">
        <li><em>01</em><div><h2>{t.notice}</h2><p>{t.noticeBody}</p></div></li>
        <li><em>02</em><div><h2>{t.candidacy}</h2><p>{t.candidacyBody}</p></div></li>
        <li><em>03</em><div><h2>{t.results}</h2><p>{t.resultsBody}</p></div></li>
      </ol>
    </main>
  );
}
