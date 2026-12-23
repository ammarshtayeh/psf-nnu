"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const steps = {
  ar: [
    ["التسجيل", "أرسل طلب الانتساب من صفحة العضوية. الدرجة الأولى لطلبة الصيدلة، والبطاقة تُفعَّل بعد اعتماد الأمانة العامة.", "/membership", "صفحة العضوية"],
    ["المكتبة", "مركز المعرفة يجمع المراجعات والبرامج والملخصات بعد الأنشطة. المحتوى الحالي للعرض، ولا يتضمن إرشاداً علاجياً.", "/library", "مركز المعرفة"],
    ["التدريب", "افتح دليل الصيدليات ثم صفحة الصيدلية. طلب التدريب يظهر للمنتسب بعد الدخول، والاستفسار النهائي يبقى مع الجهة.", "/training/places", "دليل الصيدليات"],
    ["البطاقة", "بعد الدخول تظهر البطاقة في لوحة العضو. التحقق من حالتها يتم من صفحة التحقق، والسجل الحالي محفوظ في هذا المتصفح.", "/account", "لوحة العضو"],
  ],
  en: [
    ["Registration", "Send the membership application from the membership page. The first degree is for pharmacy students, and the card turns on after the secretary general approves it.", "/membership", "Membership page"],
    ["Library", "The knowledge hub gathers reviews, programs, and summaries after activities. The current items are for preview and do not include treatment advice.", "/library", "Knowledge hub"],
    ["Training", "Open the pharmacy directory, then the pharmacy page. The training request appears for a signed-in member, and the final inquiry stays with the host.", "/training/places", "Pharmacy directory"],
    ["The card", "After sign-in, the card appears on the member desk. Its status can be checked from the verify page, and the current record stays in this browser.", "/account", "Member desk"],
  ],
} as const;

export default function GuidePage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "دليل الطالب" : "Student guide"}</p>
          <h1 className="display">{ar ? "دليل السنة الأولى" : "First-year guide"}</h1>
        </div>
        <p className="lede">{ar ? "أربع خطوات في صفحة واحدة: التسجيل، المكتبة، التدريب، والبطاقة." : "Four steps on one page: registration, the library, training, and the card."}</p>
      </header>
      <p className="note">{ar ? "هذا الدليل يشرح صفحات الموقع الحالية. المواعيد والمواد التجريبية تبقى موسومة إلى أن يعتمدها الاتحاد." : "This guide explains the current site pages. Sample dates and materials stay labeled until the federation approves them."}</p>
      <ol className="guide-list">
        {steps[lang].map(([title, text, href, label], index) => (
          <li key={href}>
            <em>{String(index + 1).padStart(2, "0")}</em>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
              <Link href={href}>{label}</Link>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
