import type { Lang } from "./i18n";

export type LocalizedText = Record<Lang, string>;

export type Testimonial = {
  id: string;
  audience: "student" | "company";
  attribution: LocalizedText;
  quote: LocalizedText;
};

export type GalleryPhoto = {
  id: string;
  src: string;
  title: LocalizedText;
  alt: LocalizedText;
  caption: LocalizedText;
  sample: boolean;
};

export type ShowcaseData = {
  testimonials: Testimonial[];
  photos: GalleryPhoto[];
  /** null means the initial illustrative value; an empty string is an explicit removal. */
  storeStat: string | null;
};

export const initialStoreStat = "12+";

export const showcaseSeed: ShowcaseData = {
  storeStat: null,
  testimonials: [
    {
      id: "sample-student",
      audience: "student",
      attribution: { ar: "طالبة صيدلة — شخصية خيالية", en: "Pharmacy student — fictional persona" },
      quote: {
        ar: "أتخيّل ورشة طلابية تتيح لي التدرّب على شرح الإرشادات الدوائية بلغة بسيطة، ثم الحصول على ملاحظات من زميلاتي.",
        en: "I can imagine a student workshop where I practice explaining medication instructions in plain language and get feedback from my peers.",
      },
    },
    {
      id: "sample-company",
      audience: "company",
      attribution: { ar: "مندوب شركة — شخصية خيالية", en: "Company representative — fictional persona" },
      quote: {
        ar: "في تعاون طلابي كهذا، نودّ أن نشرح كيف تسير مسارات العمل في قطاع الصيدلة، وأن نسمع أسئلة الطلبة قبل دخولهم سوق العمل.",
        en: "In a student collaboration like this, we’d want to explain how careers in pharmacy work and hear students’ questions before they enter the field.",
      },
    },
  ],
  photos: [
    {
      id: "university-gate",
      src: "/hero-gate.png",
      title: { ar: "بوابة جامعة النجاح", en: "An-Najah University gate" },
      alt: { ar: "بوابة حجرية تحمل اسم جامعة النجاح الوطنية وتعلوها الأعلام", en: "Stone gateway bearing the An-Najah National University name, with flags above" },
      caption: { ar: "إطلالة على مدخل الجامعة.", en: "A view of the university entrance." },
      sample: false,
    },
    {
      id: "sample-conference",
      src: "/hero-conference.jpg",
      title: { ar: "قاعة محاضرات", en: "A lecture hall" },
      alt: { ar: "متحدث على منصة مضاءة أمام صفوف من الحضور", en: "A speaker on a lit stage in front of rows of attendees" },
      caption: { ar: "صورة توضيحية لقاعة مؤتمر، وليست توثيقاً لفعالية للاتحاد.", en: "An illustrative conference setting, not a photograph of a federation event." },
      sample: true,
    },
    {
      id: "sample-campus",
      src: "/hero-campus.jpg",
      title: { ar: "مشهد من حرم جامعي", en: "A campus scene" },
      alt: { ar: "مبنى حجري تحيط به الأشجار تحت سماء زرقاء", en: "A stone building surrounded by trees beneath a blue sky" },
      caption: { ar: "مشهد توضيحي لا يُقصد به توثيق موقع بعينه.", en: "An illustrative scene, not intended to document a particular location." },
      sample: true,
    },
  ],
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

function isLocalized(value: unknown): value is LocalizedText {
  return isRecord(value) && typeof value.ar === "string" && typeof value.en === "string";
}

function isTestimonial(value: unknown): value is Testimonial {
  return isRecord(value) && typeof value.id === "string" &&
    (value.audience === "student" || value.audience === "company") &&
    isLocalized(value.attribution) && isLocalized(value.quote);
}

export const galleryUploadTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"] as const;
export const galleryUploadLimit = 1024 * 1024;
const uploadedImage = /^data:image\/(?:jpeg|png|webp|avif);base64,[A-Za-z0-9+/]+={0,2}$/;

export function isGallerySource(src: string) {
  if (src.startsWith("data:")) return uploadedImage.test(src);
  if (src.startsWith("/") && !src.startsWith("//") && !/[\\\s]/.test(src)) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

function isPhoto(value: unknown): value is GalleryPhoto {
  return isRecord(value) && typeof value.id === "string" && typeof value.src === "string" &&
    isGallerySource(value.src) && isLocalized(value.title) && isLocalized(value.alt) &&
    isLocalized(value.caption) && typeof value.sample === "boolean";
}

export function readShowcase(raw: string | null): ShowcaseData {
  if (!raw) return showcaseSeed;
  try {
    const stored: unknown = JSON.parse(raw);
    if (!isRecord(stored)) return showcaseSeed;
    return {
      testimonials: Array.isArray(stored.testimonials) ? stored.testimonials.filter(isTestimonial) : showcaseSeed.testimonials,
      photos: Array.isArray(stored.photos) ? stored.photos.filter(isPhoto) : showcaseSeed.photos,
      storeStat: typeof stored.storeStat === "string" ? stored.storeStat : null,
    };
  } catch {
    return showcaseSeed;
  }
}
