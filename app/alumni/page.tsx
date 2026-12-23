"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const stories = {
  ar: [
    ["شخصية تجريبية · خريج صيدلة", "بعد التخرج رتّبت سنة الامتياز بين المستشفى والصيدلية، ورجعت أسأل اللجنة عن مواعيد المراجعة قبل الامتحان."],
    ["شخصية تجريبية · خريجة تجميل", "بدأت بمختبر جودة تجريبي، وتعلمت أن ملف التدريب أوضح عندما تكون الشهادات والحضور موثّقة."],
    ["شخصية تجريبية · خريج دراسات عليا", "اخترت مساراً بحثياً بعد سنة عمل، وما زلت أتابع فرص الاتحاد من لوحة الفرص."],
  ],
  en: [
    ["Sample persona · pharmacy graduate", "After graduation I split the internship year between a hospital and a pharmacy, then asked the committee about review dates before the exam."],
    ["Sample persona · cosmetics graduate", "I started in a sample quality lab, and learned that a training file is clearer when certificates and attendance are recorded."],
    ["Sample persona · graduate student", "I chose a research path after a year of work, and I still follow federation openings from the opportunities board."],
  ],
} as const;

const paths = {
  ar: [
    ["صيدلية مجتمعية", "مسار تجريبي للعمل بعد الامتياز. لا توجد جهة معلنة أو مقعد مفتوح من هذه الصفحة."],
    ["مختبر جودة", "مثال لمسار بعد التخرج في ضبط الجودة. التفاصيل الحقيقية تُنشر بعد اعتماد الاتحاد."],
    ["دراسات عليا", "مثال لمسار أكاديمي. الصفحة لا تقدّم قبولاً ولا ترشيحاً."],
  ],
  en: [
    ["Community pharmacy", "A sample path after the internship year. This page does not name a host or open a seat."],
    ["Quality laboratory", "A sample post-graduation path in quality control. Real details are published after federation approval."],
    ["Graduate study", "A sample academic path. This page does not offer admission or nomination."],
  ],
} as const;

export default function AlumniPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "بعد التخرج · تجريبي" : "After graduation · sample"}</p>
          <h1 className="display">{ar ? "الخريجون" : "Alumni"}</h1>
        </div>
        <p className="lede">{ar ? "قصص قصيرة وفرص بعد التخرج. الأسماء الحالية شخصيات تجريبية إلى أن تصل الأسماء الحقيقية." : "Short stories and paths after graduation. The current names are sample personas until real names arrive."}</p>
      </header>
      <p className="note">{ar ? "المحتوى تجريبي وخيالي. لا يمثل خريجين حقيقيين ولا شراكات معلنة." : "This content is a fictional sample. It does not represent real graduates or announced partnerships."}</p>
      <section className="alumni-grid">
        {stories[lang].map(([title, text]) => (
          <article key={title}>
            <small>{ar ? "قصة تجريبية" : "Sample story"}</small>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <section className="alumni-paths">
        <h2 className="display">{ar ? "فرص بعد التخرج" : "Paths after graduation"}</h2>
        <div className="alumni-grid">
          {paths[lang].map(([title, text]) => (
            <article key={title}>
              <small>{ar ? "فرصة تجريبية" : "Sample path"}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p><Link href="/training">{ar ? "التدريب والفرص" : "Training and opportunities"}</Link></p>
      </section>
    </main>
  );
}
