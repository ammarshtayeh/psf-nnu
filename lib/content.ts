import { demoForms, demoNews } from "./demo-content";
import { withTrainingExample } from "./training-demo";
import type { Committee, Job, Mandate, NewsItem, Photo } from "./types";

const tones = [0, 1, 2, 3];

function photos(seed: string, items: [string, string][]): Photo[] {
  return items.map(([title, caption], index) => ({
    id: `${seed}-${index}`,
    title,
    caption,
    tone: tones[index % tones.length],
  }));
}

function committee(
  slug: string,
  name: string,
  kicker: string,
  summary: string,
  about: string,
  headRole: string,
  forms: [string, string][],
  shots: [string, string][],
): Committee {
  return {
    slug,
    name,
    kicker,
    summary,
    about,
    head: { role: headRole, name: "غير منشور" },
    photos: photos(slug, shots),
    forms: forms.map(([title, detail], index) => ({
      id: `${slug}-form-${index}`,
      title,
      detail,
    })),
  };
}

export const committeesSeed = (): Committee[] => [
  committee(
    "activities",
    "لجنة الأنشطة",
    "الحياة الطلابية",
    "ندوات، أيام توعية، وفعاليات تجمع طلاب الصيدلة والتجميل.",
    "اللجنة تنظّم نشاط الكلية: لقاء تعريفي، يوم صحي، وزيارة علمية. الصور والفورمات خاصة بهذه اللجنة، ورئيسها يعدّلها من لوحة الإدارة.",
    "رئيس لجنة الأنشطة",
    [
      ["طلب إقامة نشاط", "الاسم، الموعد، المكان، وعدد المشاركين المتوقع."],
      ["تسجيل حضور", "للطلاب الراغبين بتأكيد مقعد في الفعالية."],
    ],
    [
      ["لقاء البداية", "صورة الدورة الحالية"],
      ["ركن الطلاب", "من أرشيف اللجنة"],
    ],
  ),
  committee(
    "exchange",
    "التبادل الطلابي",
    "IPSF",
    "نافذة الاتحاد إلى التبادل العالمي: الشروط، المواعيد، ونموذج الاهتمام.",
    "هذه خانة مسؤول التبادل. التعريف، صورة المسؤول، وإعلانات الجولات تتبدل كل دورة، ومسار IPSF يبقى ثابتًا.",
    "مسؤول التبادل الطلابي",
    [["نموذج اهتمام بالتبادل", "السنة، اللغة، والفترة المناسبة للتدريب خارج البلد."]],
    [["جلسة تعريف", "لقاء شرح التبادل"]],
  ),
  committee(
    "media",
    "اللجنة الإعلامية",
    "صوت الاتحاد",
    "الأخبار والإعلانات المعتمدة. لا يُنشر شيء قبل موافقة الإعلام.",
    "رئيس الإعلام يدير صور التغطية ونماذج طلب التغطية. الاسم والصورة يتبدلان من لوحة الإدارة، وأرشيف الأخبار يبقى.",
    "رئيس اللجنة الإعلامية",
    [["طلب تغطية", "اسم الفعالية، الموعد، وما الذي يحتاج تصويرًا."]],
    [["تغطية المؤتمر", "من أرشيف الإعلام"]],
  ),
  committee(
    "development",
    "لجنة التنمية",
    "الشراكات",
    "تتابع علاقة الاتحاد بالصيدليات والشركات وجهات التدريب.",
    "خانة التنمية تجمع تعريف اللجنة ونماذج التواصل مع الشركاء. رئيس اللجنة يحدّث الصور من غير أن يمس باقي الموقع.",
    "رئيس لجنة التنمية",
    [["طلب تواصل شراكة", "جهة التواصل، نوع الشراكة، والفصل الدراسي."]],
    [["لقاء تعريفي", "مع شركاء الدورة"]],
  ),
  committee(
    "health",
    "الصحة العامة",
    "توعية",
    "أيام الصحة العالمية وحملات التوعية داخل الكلية.",
    "المحتوى التوعوي يُنشر بعد الاعتماد. الخانة تحمل تعريف اللجنة، صورة المسؤول، وصور الحملة، ونموذج المشاركة.",
    "مسؤول الصحة العامة",
    [["مشاركة في يوم صحي", "الاسم، السنة، والمهمة المطلوبة."]],
    [["حملة توعية", "ركن الكلية"]],
  ),
  committee(
    "education",
    "التعليم المستمر",
    "ورش",
    "ورش قصيرة ومواد مراجعة لطلاب الصيدلة والتجميل.",
    "رئيس اللجنة يرفع صورة الورشة ونموذج التسجيل. الدورة التالية تستلم نفس الخانة بصور جديدة.",
    "مسؤول التعليم المستمر",
    [["تسجيل ورشة", "عنوان الورشة، الموعد، والعدد."]],
    [["ورشة عملية", "داخل المختبر"]],
  ),
  committee(
    "humanitarian",
    "الأنشطة الإنسانية",
    "مبادرات",
    "مبادرات تطوع ومساندة ينظّمها طلاب الاتحاد.",
    "تعريف المبادرة، صورة المنسّق، وألبوم الزيارة. الفورمات خاصة بهذه اللجنة.",
    "مسؤول الأنشطة الإنسانية",
    [["انضمام لمبادرة", "الاسم، الوقت المتاح، ونوع المساعدة."]],
    [["زيارة", "من نشاط الدورة"]],
  ),
];

const originalForms = new Map(committeesSeed().flatMap((item) => item.forms.map((form) => [form.id, form] as const)));

// Keep the stored arrays authoritative: only upgrade an existing, unchanged seed form.
export function upgradeCommitteeForms(items: Committee[]): Committee[] {
  return items.map((item) => ({
    ...item,
    forms: item.forms.map((form) => {
      const original = originalForms.get(form.id);
      const demo = demoForms[form.id];
      return demo && original?.title === form.title && original.detail === form.detail
        ? { ...form, title: demo.title.ar, detail: demo.detail.ar }
        : form;
    }),
  }));
}

export const mandateSeed = (): Mandate => ({
  id: "2026",
  label: "الدورة الحالية",
  year: "2026",
  tagline: "نتعلّم. نشارك. ننتمي.",
  board: [
    { role: "الرئيس", name: "يُعلَن بعد الاعتماد" },
    { role: "نائب الرئيس", name: "يُعلَن بعد الاعتماد" },
    { role: "الأمين العام", name: "يُعلَن بعد الاعتماد" },
    { role: "أمين الصندوق", name: "يُعلَن بعد الاعتماد" },
    { role: "مسؤول الإعلام", name: "يُعلَن بعد الاعتماد" },
  ],
  committees: upgradeCommitteeForms(committeesSeed()),
});

const originalJobs: Job[] = [
  {
    id: "j1",
    title: "تدريب صيدلية مجتمعية",
    kind: "تدريب",
    city: "نابلس",
    seats: "مقعدان",
    org: "صيدلية معتمدة لدى الاتحاد",
    detail: "فصل دراسي واحد. التقديم للأعضاء بعد موافقة الاتحاد على الجهة.",
  },
  {
    id: "j2",
    title: "تدريب لدى شركة أدوية",
    kind: "تدريب",
    city: "رام الله",
    seats: "مقعد",
    org: "جهة شريكة",
    detail: "تعرّف على خط الإنتاج. لا يُعد الإعلان وعدًا بالتوظيف.",
  },
  {
    id: "j3",
    title: "تدريب مستحضرات",
    kind: "وظيفة",
    city: "نابلس",
    seats: "مقعد",
    org: "شركة مستحضرات",
    detail: "مناسب لطلاب التجميل والصيدلة. الطلب من حساب العضو.",
  },
];

export const jobs = originalJobs.map(withTrainingExample);

export function upgradeTrainingExamples(items: Job[]) {
  return items.map((item) => {
    const original = originalJobs.find((job) => job.id === item.id);
    return original && (Object.keys(original) as (keyof Job)[]).every((key) => original[key] === item[key])
      ? withTrainingExample(item)
      : item;
  });
}

const originalNews: NewsItem[] = [
  {
    id: "n1",
    title: "باب الانتساب يفتح بعد اعتماد الدورة",
    date: "الدورة الحالية",
    tag: "الاتحاد",
    body: "العضوية سنوية. الدرجة الأولى لطلاب الصيدلة، والثانية لطلاب الجامعة.",
  },
  {
    id: "n2",
    title: "المؤتمر السنوي",
    date: "عند اعتماد الموعد",
    tag: "المؤتمر",
    body: "محاضرات علمية وعملية، ومعرض للمستحضرات وشركات الأدوية.",
  },
  {
    id: "n3",
    title: "فرص التدريب تمر بموافقة الاتحاد",
    date: "مستمر",
    tag: "تدريب",
    body: "الصيدلية تنشر بعد الموافقة مرة واحدة. التقديم للأعضاء.",
  },
];

function asDemoNews(item: NewsItem): NewsItem {
  const demo = demoNews[item.id];
  return demo ? {
    ...item, title: demo.title.ar, body: demo.body.ar,
    tag: `تجريبي · ${demo.tag.ar}`, date: demo.date.ar,
  } : item;
}

export const news = originalNews.map(asDemoNews);

export function upgradeNewsExamples(items: NewsItem[]) {
  return items.map((item) => {
    const original = originalNews.find((candidate) => candidate.id === item.id);
    return original && (Object.keys(original) as (keyof NewsItem)[]).every((key) => original[key] === item[key])
      ? asDemoNews(item)
      : item;
  });
}

export function isDemoNews(item: NewsItem) {
  return item.tag.startsWith("تجريبي · ");
}

export const partnersSeed = [
  { id: "p1", name: "رعاية رئيسية", tier: "رئيسية", note: "شعار كبير في المؤتمر وعلى جدار الشركاء." },
  { id: "p2", name: "رعاية ذهبية", tier: "ذهبية", note: "ظهور في المعرض وصفحة السنة." },
  { id: "p3", name: "مشاركة", tier: "مشاركة", note: "جناح أو فرصة تدريب بعد الاعتماد." },
];

export const sessionsSeed = [
  { id: "s1", title: "افتتاح المؤتمر", kind: "علمي", track: "صيدلة", place: "المسرح" },
  { id: "s2", title: "ورشة تركيب", kind: "عملي", track: "صيدلة", place: "قاعة العمل" },
  { id: "s3", title: "العناية بالبشرة", kind: "علمي", track: "تجميل", place: "المسرح" },
];

export const portals = [
  { href: "/about", title: "نبذة عن الاتحاد", text: "الهوية، المبادئ، والأهداف." },
  { href: "/forms", title: "الفورمات", text: "كل النماذج، مجموعةً حسب اللجنة." },
  { href: "/membership", title: "الانتساب", text: "الدرجتان، الطلب، والبطاقة السنوية." },
  { href: "/structure", title: "الهيكل", text: "المجلس، اللجان، وأرشيف الدورات." },
  { href: "/training", title: "الشركات والتوظيف", text: "تدريب ووظائف من جهات معتمدة." },
  { href: "/partners", title: "الشركاء", text: "جدار الرعاية والمعرض." },
  { href: "/conference", title: "المؤتمر", text: "برنامج السنة، الحضور، والشهادة." },
  { href: "/exchange", title: "التبادل الطلابي", text: "مسار IPSF." },
  { href: "/news", title: "الأخبار", text: "ما اعتمده الإعلام." },
  { href: "/calendar", title: "مركز الفعاليات", text: "المواعيد والتسجيل وبطاقة الحضور." },
  { href: "/library", title: "مركز المعرفة", text: "مراجعات وبرامج وملخصات وصور." },
  { href: "/training", title: "التدريب والفرص", text: "تدريب وعمل وتبادل وتطوع ودليل الصيدليات." },
  { href: "/certificates", title: "الشهادات", text: "التحقق من شهادة الحضور." },
  { href: "/history", title: "الخط الزمني", text: "محطات الاتحاد بعد الاعتماد." },
  { href: "/impact", title: "أثر الاتحاد", text: "أرقام لها مصدر ظاهر." },
  { href: "/elections", title: "الانتخابات", text: "إعلان، ترشح، ونتائج. الاقتراع ورقي." },
  { href: "/voice", title: "صوت الطالب", text: "ملاحظة للمجلس، ووثائق الاتحاد." },
  { href: "/faq", title: "أسئلة شائعة", text: "الانتساب والبطاقة والتدريب والانتخابات." },
  { href: "/guide", title: "دليل السنة الأولى", text: "التسجيل والمكتبة والتدريب والبطاقة." },
  { href: "/alumni", title: "الخريجون", text: "قصص وفرص بعد التخرج. المحتوى الحالي تجريبي." },
  { href: "/contact", title: "تواصل", text: "الحرم الجديد، نابلس." },
];
