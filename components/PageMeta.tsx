"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useI18n } from "@/lib/i18n";

const pages: Record<string, { ar: [string, string]; en: [string, string] }> = {
  "/": { ar: ["الرئيسية", "الموقع الرسمي لاتحاد طلاب الصيدلة في جامعة النجاح الوطنية."], en: ["Home", "The official site of the Pharmacy Students’ Federation at An-Najah National University."] },
  "/about": { ar: ["عن الاتحاد", "تعريف باتحاد طلاب الصيدلة وأهدافه."], en: ["About", "An introduction to the Pharmacy Students’ Federation and its aims."] },
  "/structure": { ar: ["الهيكل", "هيكل الاتحاد ولجانه."], en: ["Structure", "The federation structure and its committees."] },
  "/activities": { ar: ["الأنشطة", "أنشطة لجان اتحاد طلاب الصيدلة."], en: ["Activities", "Activities of the federation committees."] },
  "/calendar": { ar: ["مركز الفعاليات", "مواعيد الفعاليات والتسجيل وبطاقة الحضور."], en: ["Events hub", "Event dates, registration, and attendance passes."] },
  "/library": { ar: ["مركز المعرفة", "مراجعات وبرامج وملخصات وصور الأنشطة."], en: ["Knowledge hub", "Reviews, programs, summaries, and activity photos."] },
  "/conference": { ar: ["المؤتمر السنوي", "معلومات المؤتمر السنوي لاتحاد طلاب الصيدلة."], en: ["Annual conference", "Information about the federation annual conference."] },
  "/membership": { ar: ["العضوية", "طلب الانتساب وبطاقة العضوية."], en: ["Membership", "Membership application and the membership card."] },
  "/forms": { ar: ["النماذج", "نماذج الاتحاد المتاحة للطلبة."], en: ["Forms", "Federation forms available to students."] },
  "/training": { ar: ["التدريب والفرص", "التبادل الطلابي والوظائف والتدريب."], en: ["Training and opportunities", "Student exchange, jobs, and training."] },
  "/training/jobs": { ar: ["الوظائف", "إعلانات الوظائف مع تصفية حسب المدينة."], en: ["Jobs", "Job listings with a city filter."] },
  "/training/places": { ar: ["التدريب", "أماكن التدريب ودليل الصيدليات مع تصفية حسب المدينة."], en: ["Training", "Training places and the pharmacy directory with a city filter."] },
  "/exchange": { ar: ["التبادل الطلابي", "معلومات التبادل الطلابي."], en: ["Student exchange", "Student exchange information."] },
  "/news": { ar: ["الأخبار", "أخبار اتحاد طلاب الصيدلة."], en: ["News", "News from the Pharmacy Students’ Federation."] },
  "/gallery": { ar: ["معرض الصور", "صور من أنشطة الاتحاد."], en: ["Gallery", "Photos from federation activities."] },
  "/partners": { ar: ["الشركاء", "صفحة الشركاء والرعاة."], en: ["Partners", "Partners and sponsors."] },
  "/contact": { ar: ["تواصل", "نموذج التواصل مع الاتحاد."], en: ["Contact", "Contact the federation."] },
  "/voice": { ar: ["صوت الطالب", "أرسل ملاحظة أو اقتراحاً إلى الهيئة."], en: ["Student voice", "Send a note or suggestion to the board."] },
  "/elections": { ar: ["الانتخابات", "معلومات الانتخابات الورقية للاتحاد."], en: ["Elections", "Information about the federation paper elections."] },
  "/login": { ar: ["دخول", "دخول المنتسب أو الإدارة."], en: ["Sign in", "Member or admin sign-in."] },
  "/account": { ar: ["لوحة العضو", "بطاقة العضو وطلباته وإشعاراته."], en: ["Member desk", "The member card, requests, and notices."] },
  "/discounts": { ar: ["الخصومات", "أمثلة خصومات ظاهرة للجميع."], en: ["Discounts", "Sample discounts visible to everyone."] },
  "/stores": { ar: ["المحلات", "المحلات المعروضة للمنتسبين."], en: ["Stores", "Stores shown to members."] },
  "/portals": { ar: ["البوابات", "دليل صفحات الموقع."], en: ["Portals", "An index of site pages."] },
  "/faq": { ar: ["أسئلة شائعة", "إجابات عن الانتساب والبطاقة والتدريب وصوت الطالب والانتخابات الورقية."], en: ["FAQ", "Answers about membership, the card, training, student voice, and paper elections."] },
  "/verify": { ar: ["تحقق من البطاقة", "التحقق من حالة بطاقة العضوية."], en: ["Verify a card", "Check a membership card status."] },
  "/certificates": { ar: ["الشهادات", "التحقق من شهادة حضور صادرة عن الاتحاد."], en: ["Certificates", "Verify an attendance certificate issued by the federation."] },
  "/opportunities": { ar: ["لوحة الفرص", "تدريب وعمل وتبادل وتطوع لطلبة الصيدلة."], en: ["Opportunities", "Training, work, exchange, and volunteering for pharmacy students."] },
  "/cv": { ar: ["السيرة الذاتية", "إنشاء سيرة أو إرفاق ملف للتقديم على الفرص."], en: ["CV", "Build a CV or attach a file to apply for openings."] },
  "/history": { ar: ["الخط الزمني", "محطات اتحاد طلاب الصيدلة بعد الاعتماد."], en: ["Timeline", "Federation milestones after approval."] },
  "/impact": { ar: ["أثر الاتحاد", "أرقام لها مصدر ظاهر من محتوى الموقع وسجلاته."], en: ["Union impact", "Figures with a visible source from site content and records."] },
  "/passes": { ar: ["بطاقة الدخول", "التحقق من بطاقة فعالية أو مؤتمر."], en: ["Entry pass", "Check an event or conference pass."] },
  "/pharmacy/join": { ar: ["استمارة إضافة صيدلية", "طلب إضافة صيدلية يبقى معلقاً حتى موافقة الإدارة."], en: ["Add a pharmacy", "A pharmacy request stays pending until an administrator approves it."] },
  "/admin": { ar: ["الإدارة", "لوحة إدارة الموقع."], en: ["Admin", "Site administration."] },
  "/guide": { ar: ["دليل السنة الأولى", "التسجيل والمكتبة والتدريب والبطاقة في صفحة واحدة."], en: ["First-year guide", "Registration, the library, training, and the card on one page."] },
  "/alumni": { ar: ["الخريجون", "قصص وفرص بعد التخرج، والمحتوى الحالي تجريبي."], en: ["Alumni", "Stories and paths after graduation. The current content is a sample."] },
  "/news/archive": { ar: ["أرشيف الأخبار", "أخبار الاتحاد مرتبة حسب الشهر."], en: ["News archive", "Federation news grouped by month."] },
};

export function PageMeta() {
  const path = usePathname();
  const { lang } = useI18n();

  useEffect(() => {
    const key = path === "/news/archive" || path === "/pharmacy/join" || path === "/training/jobs" || path === "/training/places" ? path : path.startsWith("/news/") ? "/news" : path.startsWith("/training/") ? "/training" : path.startsWith("/committees/") ? "/activities" : path.startsWith("/verify/") ? "/verify" : path.startsWith("/certificates/") ? "/certificates" : path.startsWith("/calendar/") ? "/calendar" : path.startsWith("/passes/") ? "/passes" : path;
    const missing = lang === "ar"
      ? ["الصفحة غير موجودة", "هذا الرابط لا يفتح صفحة في الموقع."] as [string, string]
      : ["Page not found", "This link does not open a page on the site."] as [string, string];
    const [title, description] = pages[key]?.[lang] ?? missing;
    const apply = () => {
      document.title = `${title} | PSF-NNU`;
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    };
    apply();
    const timer = window.setTimeout(apply, 400);
    return () => window.clearTimeout(timer);
  }, [path, lang]);

  return null;
}
