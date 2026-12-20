"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const items = {
  ar: [
    ["كيف أنتسب للاتحاد؟", "أرسل طلب الانتساب من صفحة العضوية. البطاقة تُفعَّل بعد اعتماد الأمانة العامة، والتجديد سنوي.", "/membership", "صفحة العضوية"],
    ["أين أجد بطاقة العضوية؟", "بعد الدخول، البطاقة تظهر في لوحة العضو. تقدر تطبعها من هناك أو من صفحة العضوية بعد ظهورها.", "/account", "لوحة العضو"],
    ["كيف أقدّم على تدريب؟", "افتح دليل الصيدليات، ثم صفحة الصيدلية. طلب التدريب يظهر للمنتسب بعد الدخول. حالة الاستقبال يضبطها مسؤول الموقع للعرض، والاستفسار النهائي يتم مع الجهة.", "/training", "دليل الصيدليات"],
    ["كيف أرسل ملاحظة؟", "صفحة صوت الطالب تستقبل الملاحظة، والإدارة تتابعها من لوحة التحكم. الرد يظهر في لوحة العضو.", "/voice", "صوت الطالب"],
    ["هل الاقتراع إلكتروني؟", "الانتخابات تُعلن على الموقع، والاقتراع يبقى ورقياً. لا يوجد تصويت مباشر من هذه الصفحات.", "/elections", "صفحة الانتخابات"],
    ["أين مواعيد المحاضرات والمواد؟", "مركز الفعاليات يعرض المواعيد. التسجيل يُفتح بعد اعتماد الإدارة، ومركز المعرفة يجمع المراجعات والبرامج والملخصات. المحتوى الحالي للعرض.", "/calendar", "مركز الفعاليات"],
    ["كيف أتحقق من شهادة؟", "أدخل رمز الشهادة في صفحة الشهادات. الشهادة تصدر بعد تسجيل الحضور، والسجل الحالي محفوظ في هذا المتصفح.", "/certificates", "صفحة الشهادات"],
  ],
  en: [
    ["How do I join the federation?", "Send the membership application from the membership page. The card turns on after the secretary general approves it, and renewal is yearly.", "/membership", "Membership page"],
    ["Where is my membership card?", "After sign-in, the card appears on the member desk. You can print it there or from the membership page once it is shown.", "/account", "Member desk"],
    ["How do I apply for training?", "Open the pharmacy directory, then the pharmacy page. The training request appears for a signed-in member. The receiving status is set by the site admin for preview, and the final inquiry stays with the pharmacy.", "/training", "Pharmacy directory"],
    ["How do I send a note?", "The student-voice page receives the note, and the administration follows it from the dashboard. The reply appears on the member desk.", "/voice", "Student voice"],
    ["Is voting electronic?", "Elections are announced on the site, and voting stays on paper. These pages do not run a live vote.", "/elections", "Elections page"],
    ["Where are lecture dates and materials?", "The events hub shows the dates. Registration opens after the administration approves it, and the knowledge hub gathers reviews, programs, and summaries. The current items are for preview.", "/calendar", "Events hub"],
    ["How do I verify a certificate?", "Enter the certificate code on the certificates page. A certificate is issued after attendance is recorded, and the current record stays in this browser.", "/certificates", "Certificates page"],
  ],
} as const;

export default function FaqPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "دليل الطالب" : "Student guide"}</p>
          <h1 className="display">{ar ? "أسئلة شائعة" : "Common questions"}</h1>
        </div>
        <p className="lede">
          {ar
            ? "إجابات قصيرة عن الانتساب والبطاقة والتدريب وصوت الطالب والانتخابات الورقية."
            : "Short answers about membership, the card, training, student voice, and paper elections."}
        </p>
      </header>
      <div className="faq-list">
        {items[lang].map(([question, answer, href, label]) => (
          <details className="faq-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
            <p><Link href={href}>{label}</Link></p>
          </details>
        ))}
      </div>
    </main>
  );
}
