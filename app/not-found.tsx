"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "الصفحة غير موجودة" : "Page not found"}</p>
          <h1 className="display">{ar ? "هذا الرابط لا يفتح صفحة في الموقع" : "This link does not open a page on the site"}</h1>
        </div>
        <p className="lede">{ar ? "ارجع إلى الرئيسية، أو افتح الأخبار والتقويم من القائمة." : "Return home, or open news and the calendar from the menu."}</p>
      </header>
      <p className="hero-actions">
        <Link className="btn" href="/">{ar ? "الرئيسية" : "Home"}</Link>
        <Link className="btn gold" href="/news">{ar ? "الأخبار" : "News"}</Link>
      </p>
    </main>
  );
}
