"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ui } from "./ui";

export type Lang = "ar" | "en";
export type Theme = "light" | "dark";

const copy = {
  ar: {
    nav: ["الرئيسية", "البوابات", "عن الاتحاد", "الهيكل", "الانتساب", "التدريب", "المؤتمر"],
    account: "حسابي",
    menu: "القائمة",
    footerTitle: "مساحة للمعرفة. مجتمع للأثر.",
    footerPlace: "اتحاد طلاب الصيدلة — جامعة النجاح الوطنية، نابلس",
    voice: "صوت الطالب",
    elections: "الانتخابات",
    partners: "الشركاء",
    admin: "الإدارة",
    portalsKicker: "دليل الموقع",
    portalsTitle: "البوابات",
    portalsLede: "ثلاثة أبواب: الاتحاد، اللجان، والفرص. كل بطاقة تفتح صفحتها.",
    union: "الاتحاد",
    committees: "اللجان",
    opportunities: "الفرص",
    light: "فاتح",
    dark: "داكن",
  },
  en: {
    nav: ["Home", "Portals", "About", "Structure", "Membership", "Training", "Conference"],
    account: "Account",
    menu: "Menu",
    footerTitle: "A place for knowledge. A community for impact.",
    footerPlace: "Pharmaceutical Students’ Federation — An-Najah National University, Nablus",
    voice: "Student voice",
    elections: "Elections",
    partners: "Partners",
    admin: "Admin",
    portalsKicker: "Site index",
    portalsTitle: "Portals",
    portalsLede: "Three doors: the federation, the committees, and opportunities. Each card opens its page.",
    union: "The federation",
    committees: "Committees",
    opportunities: "Opportunities",
    light: "Light",
    dark: "Dark",
  },
} as const;

const gates = {
  "/about": { group: "union", ar: ["نبذة عن الاتحاد", "الهوية، المبادئ، والأهداف."], en: ["About the federation", "Identity, principles, and goals."] },
  "/structure": { group: "union", ar: ["الهيكل", "المجلس واللجان والدورة الحالية."], en: ["Structure", "Board, committees, and the current term."] },
  "/membership": { group: "union", ar: ["الانتساب", "الدرجتان، الطلب، والبطاقة السنوية."], en: ["Membership", "Two degrees, the application, and the yearly card."] },
  "/forms": { group: "union", ar: ["النماذج", "كل نموذج داخل لجنته."], en: ["Forms", "Every form lives with its committee."] },
  "/news": { group: "union", ar: ["الأخبار", "ما اعتمده الإعلام فقط."], en: ["News", "Only what the media team has approved."] },
  "/calendar": { group: "union", ar: ["التقويم", "مواعيد المحاضرات والورش والأنشطة."], en: ["Calendar", "Dates for lectures, workshops, and activities."] },
  "/library": { group: "union", ar: ["مركز المعرفة", "مراجعات وبرامج وملخصات بعد الأنشطة."], en: ["Knowledge hub", "Reviews, programs, and summaries after activities."] },
  "/history": { group: "union", ar: ["الخط الزمني", "محطات الاتحاد بعد الاعتماد."], en: ["Timeline", "Federation milestones after approval."] },
  "/impact": { group: "union", ar: ["أثر الاتحاد", "أرقام لها مصدر ظاهر."], en: ["Union impact", "Figures with a visible source."] },
  "/elections": { group: "union", ar: ["الانتخابات", "إعلان، ترشح، ونتائج. الاقتراع ورقي."], en: ["Elections", "Notice, candidacy, and results. Voting stays on paper."] },
  "/voice": { group: "union", ar: ["صوت الطالب", "ملاحظة للمجلس، ووثائق الاتحاد."], en: ["Student voice", "A note to the board, and federation documents."] },
  "/faq": { group: "union", ar: ["أسئلة شائعة", "الانتساب، البطاقة، التدريب، والانتخابات الورقية."], en: ["FAQ", "Membership, the card, training, and paper elections."] },
  "/guide": { group: "union", ar: ["دليل السنة الأولى", "التسجيل والمكتبة والتدريب والبطاقة."], en: ["First-year guide", "Registration, the library, training, and the card."] },
  "/alumni": { group: "opportunities", ar: ["الخريجون", "قصص وفرص بعد التخرج. المحتوى الحالي تجريبي."], en: ["Alumni", "Stories and paths after graduation. The current content is a sample."] },
  "/activities": { group: "committees", ar: ["أرشيف الأنشطة", "صور اللجان في مكان واحد."], en: ["Activities archive", "Committee photos in one place."] },
  "/exchange": { group: "opportunities", ar: ["التبادل الطلابي", "مسار IPSF من الشروط إلى الطلب."], en: ["Student exchange", "The IPSF path, from requirements to the application."] },
  "/training": { group: "opportunities", ar: ["التدريب والفرص", "التبادل الطلابي والوظائف والتدريب."], en: ["Training and opportunities", "Student exchange, jobs, and training."] },
  "/training/jobs": { group: "opportunities", ar: ["الوظائف", "إعلانات العمل مع تصفية حسب المدينة."], en: ["Jobs", "Job listings with a city filter."] },
  "/training/places": { group: "opportunities", ar: ["التدريب", "أماكن التدريب ودليل الصيدليات."], en: ["Training", "Training places and the pharmacy directory."] },
  "/opportunities": { group: "opportunities", ar: ["لوحة الفرص", "تدريب وعمل وتبادل وتطوع."], en: ["Opportunities", "Training, work, exchange, and volunteering."] },
  "/cv": { group: "opportunities", ar: ["السيرة الذاتية", "إنشاء سيرة أو إرفاق ملف للتقديم."], en: ["CV", "Build a CV or attach a file to apply."] },
  "/certificates": { group: "opportunities", ar: ["الشهادات", "التحقق من شهادة الحضور."], en: ["Certificates", "Verify an attendance certificate."] },
  "/partners": { group: "opportunities", ar: ["الشركاء", "مستويات الرعاية وجدار الشعارات."], en: ["Partners", "Sponsorship tiers and the logo wall."] },
  "/conference": { group: "opportunities", ar: ["المؤتمر", "البرنامج، المعرض، والحضور."], en: ["Conference", "Agenda, exhibition, and attendance."] },
  "/contact": { group: "opportunities", ar: ["تواصل", "الحرم الجامعي الجديد، نابلس."], en: ["Contact", "New campus, Nablus."] },
} as const;

const committeeEn: Record<string, [string, string]> = {
  activities: ["Activities", "Talks, health days, and student events."],
  exchange: ["Student exchange", "IPSF requirements, dates, and the interest form."],
  media: ["Media", "Approved news and coverage requests."],
  development: ["Development", "Partnerships with pharmacies and companies."],
  health: ["Public health", "Awareness days and campaigns."],
  education: ["Continuing education", "Short workshops and review sessions."],
  humanitarian: ["Humanitarian work", "Volunteering and support initiatives."],
};

type Copy = { [K in keyof (typeof copy)["ar"]]: K extends "nav" ? readonly string[] : string };

type Ctx = {
  lang: Lang;
  theme: Theme;
  t: Copy;
  ready: boolean;
  setLang: (lang: Lang) => void;
  setTheme: (theme: Theme) => void;
};

const C = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, updateLang] = useState<Lang>("ar");
  const [theme, updateTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("psf-lang");
      const savedTheme = localStorage.getItem("psf-theme");
      if (savedLang === "ar" || savedLang === "en") updateLang(savedLang);
      if (savedTheme === "light" || savedTheme === "dark") updateTheme(savedTheme);
    } catch {
      // The defaults still work when local preferences cannot be read.
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
  }, [lang, theme, ready]);

  const value = useMemo<Ctx>(() => ({
    lang,
    theme,
    t: copy[lang],
    ready,
    setLang(next) {
      updateLang(next);
      savePreference("psf-lang", next);
    },
    setTheme(next) {
      updateTheme(next);
      savePreference("psf-theme", next);
    },
  }), [lang, theme, ready]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The preference still applies for this visit.
  }
}

export function useI18n() {
  const value = useContext(C);
  if (!value) throw new Error("i18n missing");
  return value;
}

export function gateCopy(href: string, lang: Lang, fallback: [string, string]) {
  const item = gates[href as keyof typeof gates];
  if (!item) return { group: "committees" as const, title: fallback[0], text: fallback[1] };
  const pair = item[lang];
  return { group: item.group, title: pair[0], text: pair[1] };
}

export const showcase = {
  ar: {
    slogan: "معاً .. نصنع الفرق",
    about: "عن الاتحاد",
    activities: "الأنشطة",
    conference: "المؤتمر السنوي",
    membership: "العضوية",
    training: "التدريب والفرص",
    news: "الأخبار",
    partners: "الشركاء والرعاة",
    home: "الرئيسية",
    search: "بحث",
    heroTitle: "اتحاد طلبة الصيدلة",
    heroUni: "جامعة النجاح الوطنية",
    heroLine: "هنا يبدأ الأساس وتتسع الآفاق",
    join: "انضم إلينا",
    know: "تعرف على الاتحاد",
    qAbout: "عن الاتحاد وأهدافه",
    qNews: "الأخبار والأنشطة",
    qElect: "الانتخابات",
    qConf: "المؤتمر السنوي",
    qCalendar: "التقويم",
    qLibrary: "مكتبة المواد",
    qAccount: "لوحة العضو",
    qCard: "العضوية وبطاقة العضوية الرقمية",
    qJobs: "التدريب والفرص",
    qPartners: "الشركاء والرعاة",
    cardTitle: "بطاقتك الرقمية بين يديك",
    cardText: "أبرز عضويتك واستفد من مزايا الاتحاد.",
    start: "ابدأ الآن",
    cardName: "عضو في الاتحاد",
    annual: "المؤتمر السنوي",
    confTitle: "المؤتمر السنوي لاتحاد طلبة الصيدلة",
    confLine: "علم .. تواصل .. فرص أكبر",
    register: "التسجيل الآن",
    schedule: "جدول المحاضرات",
    speakers: "المتحدثون",
    exhibition: "المعرض",
    certificates: "إصدار الشهادات",
    latest: "أحدث الأخبار",
    viewAll: "عرض الكل",
    serve: "صيدلة النجاح .. في خدمة مجتمعنا",
    members: "عضو",
    yearly: "نشاط سنوي",
    sponsors: "شريك ورعي",
    ourPartners: "شركاؤنا في النجاح",
    brand: "اتحاد طلبة الصيدلة",
    campus: "جامعة النجاح الوطنية",
  },
  en: {
    slogan: "Together, we make a difference",
    about: "About",
    activities: "Activities",
    conference: "Conference",
    membership: "Membership",
    training: "Training and opportunities",
    news: "News",
    partners: "Partners",
    home: "Home",
    search: "Search",
    heroTitle: "Pharmacy Students’ Federation",
    heroUni: "An-Najah National University",
    heroLine: "Here the foundation begins, and horizons widen",
    join: "Join us",
    know: "About the federation",
    qAbout: "About the federation",
    qNews: "News and activities",
    qElect: "Elections",
    qConf: "Annual conference",
    qCalendar: "Calendar",
    qLibrary: "Materials library",
    qAccount: "Member desk",
    qCard: "Membership and digital card",
    qJobs: "Training and opportunities",
    qPartners: "Partners and sponsors",
    cardTitle: "Your digital card, in hand",
    cardText: "Carry your membership and use the federation’s benefits.",
    start: "Start now",
    cardName: "Federation member",
    annual: "Annual conference",
    confTitle: "Pharmacy Students’ Federation annual conference",
    confLine: "Science, connection, and opportunity",
    register: "Register now",
    schedule: "Lecture schedule",
    speakers: "Speakers",
    exhibition: "Exhibition",
    certificates: "Certificates",
    latest: "Latest news",
    viewAll: "View all",
    serve: "An-Najah pharmacy, in service of our community",
    members: "Members",
    yearly: "Activities a year",
    sponsors: "Partners and sponsors",
    ourPartners: "Our partners",
    brand: "Pharmacy Students’ Federation",
    campus: "An-Najah National University",
  },
} as const;

export function useUi(): { [K in keyof import("./ui").Ui]: string } {
  const { lang } = useI18n();
  return ui[lang];
}

export function committeeCopy(slug: string, lang: Lang, fallback: [string, string]) {
  if (lang === "en" && committeeEn[slug]) {
    const pair = committeeEn[slug];
    return { title: pair[0], text: pair[1] };
  }
  return { title: fallback[0], text: fallback[1] };
}
