import type { Metadata } from "next";

export const siteUrl = "https://psf-nnu.vercel.app";

export const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "شعار اتحاد طلاب الصيدلة في جامعة النجاح الوطنية",
};

type PageCopy = { title: string; description: string };

export const pages: Record<string, PageCopy> = {
  "/": { title: "الرئيسية", description: "الموقع الرسمي لاتحاد طلاب الصيدلة في جامعة النجاح الوطنية." },
  "/about": { title: "عن الاتحاد", description: "تعريف باتحاد طلاب الصيدلة وأهدافه." },
  "/structure": { title: "الهيكل", description: "هيكل الاتحاد ولجانه." },
  "/activities": { title: "الأنشطة", description: "أنشطة لجان اتحاد طلاب الصيدلة." },
  "/calendar": { title: "مركز الفعاليات", description: "مواعيد الفعاليات والتسجيل وبطاقة الحضور." },
  "/library": { title: "مركز المعرفة", description: "مراجعات وبرامج وملخصات وصور الأنشطة." },
  "/conference": { title: "المؤتمر السنوي", description: "معلومات المؤتمر السنوي لاتحاد طلاب الصيدلة." },
  "/membership": { title: "العضوية", description: "طلب الانتساب وبطاقة العضوية." },
  "/forms": { title: "النماذج", description: "نماذج الاتحاد المتاحة للطلبة." },
  "/training": { title: "التدريب والفرص", description: "التبادل الطلابي والوظائف والتدريب." },
  "/training/jobs": { title: "الوظائف", description: "إعلانات الوظائف مع تصفية حسب المدينة." },
  "/training/places": { title: "التدريب", description: "أماكن التدريب ودليل الصيدليات مع تصفية حسب المدينة." },
  "/exchange": { title: "التبادل الطلابي", description: "معلومات التبادل الطلابي." },
  "/news": { title: "الأخبار", description: "أخبار اتحاد طلاب الصيدلة." },
  "/news/archive": { title: "أرشيف الأخبار", description: "أخبار الاتحاد مرتبة حسب الشهر." },
  "/gallery": { title: "معرض الصور", description: "صور من أنشطة الاتحاد." },
  "/partners": { title: "الشركاء", description: "صفحة الشركاء والرعاة." },
  "/contact": { title: "تواصل", description: "نموذج التواصل مع الاتحاد." },
  "/voice": { title: "صوت الطالب", description: "أرسل ملاحظة أو اقتراحاً إلى الهيئة." },
  "/elections": { title: "الانتخابات", description: "معلومات الانتخابات الورقية للاتحاد." },
  "/login": { title: "دخول", description: "دخول المنتسب أو الإدارة." },
  "/account": { title: "لوحة العضو", description: "بطاقة العضو وطلباته وإشعاراته." },
  "/discounts": { title: "الخصومات", description: "أمثلة خصومات ظاهرة للجميع." },
  "/stores": { title: "المحلات", description: "محلات تجريبية ظاهرة للجميع." },
  "/portals": { title: "البوابات", description: "دليل صفحات الموقع." },
  "/faq": { title: "أسئلة شائعة", description: "إجابات عن الانتساب والبطاقة والتدريب وصوت الطالب والانتخابات الورقية." },
  "/verify": { title: "تحقق من البطاقة", description: "التحقق من حالة بطاقة العضوية." },
  "/certificates": { title: "الشهادات", description: "التحقق من شهادة حضور صادرة عن الاتحاد." },
  "/opportunities": { title: "لوحة الفرص", description: "تدريب وعمل وتبادل وتطوع لطلبة الصيدلة." },
  "/cv": { title: "السيرة الذاتية", description: "إنشاء سيرة ذاتية أو إرفاق ملف للتقديم على التدريب والعمل." },
  "/history": { title: "الخط الزمني", description: "محطات اتحاد طلاب الصيدلة بعد الاعتماد." },
  "/impact": { title: "أثر الاتحاد", description: "أرقام لها مصدر ظاهر من محتوى الموقع وسجلاته." },
  "/passes": { title: "بطاقة الدخول", description: "التحقق من بطاقة فعالية أو مؤتمر." },
  "/guide": { title: "دليل السنة الأولى", description: "التسجيل والمكتبة والتدريب والبطاقة في صفحة واحدة." },
  "/alumni": { title: "الخريجون", description: "قصص وفرص بعد التخرج، والمحتوى الحالي تجريبي." },
  "/pharmacy": { title: "الصيدلية", description: "صفحة الصيدلية في موقع الاتحاد." },
  "/pharmacy/join": { title: "استمارة إضافة صيدلية", description: "طلب إضافة صيدلية يبقى معلقاً حتى موافقة الإدارة." },
  "/admin": { title: "الإدارة", description: "لوحة إدارة الموقع." },
};

export function pageMeta(path: string, copy = pages[path]): Metadata {
  const page = copy ?? { title: "الصفحة غير موجودة", description: "هذا الرابط لا يفتح صفحة في الموقع." };
  const title = `${page.title} | PSF-NNU`;
  return {
    title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: page.description,
      url: path,
      locale: "ar_PS",
      type: "website",
      siteName: "اتحاد طلاب الصيدلة",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [shareImage.url],
    },
  };
}
