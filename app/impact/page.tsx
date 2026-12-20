"use client";

import { publishedNews } from "@/lib/publish";
import { useCampus } from "@/lib/campus-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import { useSite } from "@/lib/store";

export default function ImpactPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { site } = useSite();
  const desk = useDesk();
  const campus = useCampus();
  const ops = useOps();
  const directory = usePharmacyDirectory();

  const counted = [
    [ar ? "أخبار منشورة" : "Published news", String(publishedNews(site.news).length), ar ? "من قائمة الأخبار الحالية" : "From the current news list"],
    [ar ? "مواعيد في التقويم" : "Calendar dates", String(desk.events.length), ar ? "من تقويم الموقع" : "From the site calendar"],
    [ar ? "مواد المكتبة" : "Library items", String(desk.library.length), ar ? "من مكتبة المواد" : "From the materials library"],
    [ar ? "صيدليات في الدليل" : "Pharmacies in the directory", String(directory.rows.length), ar ? "من دليل الصيدليات المحفوظ" : "From the saved pharmacy directory"],
    [ar ? "لجان الدورة" : "Term committees", String(site.committees.length), ar ? "من هيكل الدورة الحالية" : "From the current term structure"],
  ];

  const local = [
    [ar ? "طلبات انتساب في هذا المتصفح" : "Membership applications in this browser", String(ops.members.length)],
    [ar ? "طلبات تدريب في هذا المتصفح" : "Training requests in this browser", String(desk.training.length)],
    [ar ? "تسجيلات مؤتمر في هذا المتصفح" : "Conference registrations in this browser", String(ops.regs.length)],
    [ar ? "بطاقات فعاليات في هذا المتصفح" : "Event passes in this browser", String(campus.passes.length)],
    [ar ? "شهادات صادرة في هذا المتصفح" : "Certificates issued in this browser", String(campus.certificates.filter((item) => !item.revoked).length)],
  ];

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "الأثر" : "Impact"}</p>
          <h1 className="display">{ar ? "لوحة أثر الاتحاد" : "Union impact dashboard"}</h1>
        </div>
        <p className="lede">{ar ? "كل رقم هنا له مصدر ظاهر. الأرقام المنشورة في الرئيسية يكتبها المسؤول، وهذه اللوحة تعدّ المحتوى والسجلات الحالية." : "Every figure here has a visible source. The homepage figures are typed by the administrator; this dashboard counts current content and records."}</p>
      </header>

      <section className="section">
        <h2>{ar ? "أرقام تنشرها الإدارة" : "Figures published by the administration"}</h2>
        <div className="impact-grid">
          <article><small>{ar ? "المنتسبون" : "Members"}</small><strong dir="ltr">{site.membersStat}</strong><span>{ar ? "رقم منشور من لوحة الإدارة" : "Published from the admin desk"}</span></article>
          <article><small>{ar ? "الأنشطة" : "Activities"}</small><strong dir="ltr">{site.activitiesStat}</strong><span>{ar ? "رقم منشور من لوحة الإدارة" : "Published from the admin desk"}</span></article>
          <article><small>{ar ? "الشركاء" : "Partners"}</small><strong dir="ltr">{site.partnersStat}</strong><span>{ar ? "رقم منشور من لوحة الإدارة" : "Published from the admin desk"}</span></article>
        </div>
      </section>

      <section className="section">
        <h2>{ar ? "ما يمكن عدّه من محتوى الموقع" : "What can be counted from site content"}</h2>
        <div className="impact-grid">
          {counted.map(([label, value, source]) => (
            <article key={label}><small>{label}</small><strong dir="ltr">{value}</strong><span>{source}</span></article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{ar ? "سجلات هذا المتصفح" : "Records in this browser"}</h2>
        <p className="note">{ar ? "هذه الأعداد تخص البيانات المحفوظة هنا فقط، وليست إحصاءً رسمياً لكل الطلبة." : "These counts cover data saved here only. They are not an official census of all students."}</p>
        <div className="impact-grid">
          {local.map(([label, value]) => (
            <article key={label}><small>{label}</small><strong dir="ltr">{value}</strong><span>{ar ? "من التخزين المحلي لهذا المتصفح" : "From this browser’s local storage"}</span></article>
          ))}
        </div>
      </section>
    </main>
  );
}
