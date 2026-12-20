"use client";

import { useState } from "react";
import { useI18n, useUi } from "@/lib/i18n";
import { say } from "@/lib/ui";

export default function PharmacyPage() {
  const { lang } = useI18n();
  const t = useUi();
  const [sent, setSent] = useState(false);
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.pharmacyKicker}</p>
          <h1 className="display">{t.pharmacyTitle}</h1>
        </div>
        <p className="lede">{t.pharmacyLede}</p>
      </header>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <input required placeholder={t.orgName} />
        <input required placeholder={t.openingTitle} />
        <select defaultValue="تدريب">
          <option value="تدريب">{say(lang, "تدريب")}</option>
          <option value="وظيفة">{say(lang, "وظيفة")}</option>
        </select>
        <textarea required placeholder={t.description} />
        <button className="btn" type="submit">{t.sendReview}</button>
        {sent && <p className="note">{t.draftSaved}</p>}
      </form>
    </main>
  );
}
