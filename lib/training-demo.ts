import type { Job } from "./types";

type TranslatedFields = Pick<Job, "title" | "org" | "detail">;
const examples: { id: string; ar: TranslatedFields; en: TranslatedFields }[] = [
  {
    id: "j1",
    ar: {
      title: "تدريب ميداني في صيدلية مجتمعية",
      org: "صيدلية مجتمعية افتراضية",
      detail: "أربع مناوبات صباحية أسبوعياً لمدة ستة أسابيع. يتدرّب الطالب على استقبال الوصفات، ترتيب المخزون، وتوثيق ساعات التدريب بإشراف الصيدلي.",
    },
    en: {
      title: "Community pharmacy placement",
      org: "Sample community pharmacy",
      detail: "Four morning shifts a week for six weeks. Students practise receiving prescriptions, organising stock, and logging placement hours under a pharmacist’s supervision.",
    },
  },
  {
    id: "j2",
    ar: {
      title: "تدريب صيفي في ضمان الجودة",
      org: "مختبر أدوية افتراضي",
      detail: "برنامج لأربعة أسابيع لطلبة السنوات المتقدمة، يشمل مراجعة السجلات وملاحظة إجراءات أخذ العينات وتوثيقها مع المشرف.",
    },
    en: {
      title: "Summer placement in quality assurance",
      org: "Sample pharmaceutical laboratory",
      detail: "A four-week programme for advanced-year students covering record review and supervised observation and documentation of sampling procedures.",
    },
  },
  {
    id: "j3",
    ar: {
      title: "مساعد ضمان جودة للمستحضرات",
      org: "مختبر مستحضرات افتراضي",
      detail: "دوام جزئي لخريجي الصيدلة أو التجميل؛ تشمل المهام مراجعة الملصقات، متابعة سجلات الدفعات، وتنسيق ملاحظات الفحص.",
    },
    en: {
      title: "Cosmetics quality assurance assistant",
      org: "Sample cosmetics laboratory",
      detail: "A part-time role for pharmacy or cosmetics graduates, covering label checks, batch records, and coordination of inspection notes.",
    },
  },
];

export function withTrainingExample(job: Job): Job {
  const example = examples.find((item) => item.id === job.id);
  return example ? { ...job, ...example.ar } : job;
}

export const trainingEnglish = Object.fromEntries(examples.flatMap(({ ar, en }) =>
  (Object.keys(ar) as (keyof TranslatedFields)[]).map((key) => [ar[key], en[key]]),
));
