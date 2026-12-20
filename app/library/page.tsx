"use client";

import Link from "next/link";
import { PageSkeleton } from "@/components/SiteSkeleton";
import { useMemo, useState } from "react";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import type { MaterialKind } from "@/lib/desk";
import styles from "@/components/desk.module.css";

const kinds: Array<"all" | MaterialKind> = ["all", "review", "research", "program", "summary", "photos"];

const copy = {
  ar: {
    kicker: "المعرفة · تجريبي",
    title: "مركز المعرفة الصيدلانية",
    lede: "مراجعات ومواد أنشطة وبرامج. المحتوى الحالي للعرض، ولا يتضمن إرشاداً علاجياً. البحث الطلابي يُنشر بعد الاعتماد.",
    loading: "جارٍ تحميل المركز…",
    empty: "لا توجد مواد في هذا التصنيف حالياً.",
    open: "افتح المادة",
    all: "الكل",
    program: "برنامج",
    summary: "ملخص",
    photos: "صور",
    review: "مراجعة",
    research: "بحث طلابي",
  },
  en: {
    kicker: "Knowledge · sample",
    title: "Pharmacy knowledge hub",
    lede: "Reviews, activity materials, and programs. The current items are for preview and do not include treatment advice. Student research is published after approval.",
    loading: "Loading the hub…",
    empty: "There are no items in this category yet.",
    open: "Open the item",
    all: "All",
    program: "Program",
    summary: "Summary",
    photos: "Photos",
    review: "Review",
    research: "Student research",
  },
};

export default function LibraryPage() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { library, ready } = useDesk();
  const [kind, setKind] = useState<(typeof kinds)[number]>("all");
  const rows = useMemo(() => library.filter((item) => kind === "all" || item.kind === kind), [kind, library]);

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.kicker}</p>
          <h1 className="display">{t.title}</h1>
        </div>
        <p className="lede">{t.lede}</p>
      </header>
      <div className="row">
        {kinds.map((item) => (
          <button key={item} className={item === kind ? "btn" : "btn gold"} type="button" onClick={() => setKind(item)}>{t[item]}</button>
        ))}
      </div>
      {!ready && <PageSkeleton />}
      {ready && rows.length === 0 && <p className="note">{t.empty}</p>}
      <div className={styles.grid}>
        {ready && rows.map((item) => (
          <article className={styles.card} key={item.id}>
            <img className={styles.media} src={item.image} alt="" />
            <span className={styles.status}>{t[item.kind]}</span>
            <h2>{item.title[lang]}</h2>
            <p className="muted">{item.date}</p>
            <p>{item.summary[lang]}</p>
            <p><Link href={item.href}>{t.open}</Link></p>
          </article>
        ))}
      </div>
    </main>
  );
}
