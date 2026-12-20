import type { Localized } from "./pharmacy-directory";

export type TrainingStatus = "pending" | "accepted" | "declined";
export type VoiceStatus = "new" | "review" | "closed";
export type EventKind = "lecture" | "workshop" | "activity" | "conference";
export type MaterialKind = "program" | "summary" | "photos" | "review" | "research";

export type TrainingApp = {
  id: string;
  pharmacyId: string;
  email: string;
  name: string;
  note: string;
  status: TrainingStatus;
  createdAt: string;
};

export type VoiceNote = {
  id: string;
  email: string;
  subject: string;
  body: string;
  status: VoiceStatus;
  reply: string;
  createdAt: string;
};

export type CalendarEvent = {
  id: string;
  date: string;
  time: string;
  kind: EventKind;
  title: Localized;
  place: Localized;
  detail: Localized;
};

export type LibraryItem = {
  id: string;
  date: string;
  kind: MaterialKind;
  title: Localized;
  summary: Localized;
  href: string;
  image: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  topic: string;
  body: string;
  status: VoiceStatus;
  reply: string;
  createdAt: string;
};

export type DeskState = {
  training: TrainingApp[];
  voice: VoiceNote[];
  contact: ContactMessage[];
  events: CalendarEvent[];
  library: LibraryItem[];
};

export const deskKey = "psf-desk-v1";

export const seedEvents: CalendarEvent[] = [
  {
    id: "ev-lecture",
    date: "2027-01-12",
    time: "12:00",
    kind: "lecture",
    title: { ar: "محاضرة تعريفية بالتدريب الصيدلي", en: "Introductory lecture on pharmacy training" },
    place: { ar: "قاعة الكلية، الحرم الجديد", en: "Faculty hall, new campus" },
    detail: { ar: "موعد تجريبي للعرض. يوضح كيف يظهر جدول المحاضرات قبل اعتماد البرنامج.", en: "A sample date for the preview. It shows how the lecture schedule appears before the program is approved." },
  },
  {
    id: "ev-workshop",
    date: "2027-02-03",
    time: "10:30",
    kind: "workshop",
    title: { ar: "ورشة مهارات التواصل مع المراجع", en: "Workshop on speaking with visitors" },
    place: { ar: "مختبر المهارات", en: "Skills lab" },
    detail: { ar: "ورشة تجريبية. التسجيل الفعلي يُعلن لاحقاً من الاتحاد.", en: "A sample workshop. Real registration will be announced later by the federation." },
  },
  {
    id: "ev-activity",
    date: "2027-02-18",
    time: "11:00",
    kind: "activity",
    title: { ar: "يوم توعية صحية في الحرم", en: "Campus health-awareness day" },
    place: { ar: "الساحة الرئيسية", en: "Main courtyard" },
    detail: { ar: "نشاط تجريبي للجان. لا يتضمن إرشاداً علاجياً.", en: "A sample committee activity. It does not include treatment advice." },
  },
  {
    id: "ev-conference",
    date: "2027-03-10",
    time: "09:00",
    kind: "conference",
    title: { ar: "لقاء تحضيري للمؤتمر السنوي", en: "Preparatory meeting for the annual conference" },
    place: { ar: "يُحدد بعد الاعتماد", en: "To be set after approval" },
    detail: { ar: "موعد تجريبي. موعد المؤتمر الرسمي يُنشر بعد الاعتماد.", en: "A sample date. The official conference date is published after approval." },
  },
];

export const seedLibrary: LibraryItem[] = [
  {
    id: "lib-program",
    date: "2026-12-01",
    kind: "program",
    title: { ar: "برنامج المؤتمر — نسخة عرض", en: "Conference program — preview copy" },
    summary: { ar: "هيكل تجريبي لبرنامج اليوم: افتتاح، جلسات، ومعرض. ليس البرنامج المعتمد.", en: "A sample day structure: opening, sessions, and exhibition. This is not the approved program." },
    href: "/conference",
    image: "/hero-conference.jpg",
  },
  {
    id: "lib-summary",
    date: "2026-11-18",
    kind: "summary",
    title: { ar: "ملخص نشاط اللجان", en: "Committee activity summary" },
    summary: { ar: "ملخص تجريبي لما يمكن أرشفته بعد النشاط: الهدف، اللجنة، وما الذي يُراجع لاحقاً.", en: "A sample summary of what can be archived after an activity: the aim, the committee, and what to review later." },
    href: "/activities",
    image: "/hero-campus.jpg",
  },
  {
    id: "lib-photos",
    date: "2026-10-22",
    kind: "photos",
    title: { ar: "صور من أنشطة الاتحاد", en: "Photos from federation activities" },
    summary: { ar: "مدخل تجريبي إلى معرض الصور. الصور المعروضة للمعاينة وليست أرشيفاً رسمياً.", en: "A sample entry to the photo gallery. The photos are for preview and are not an official archive." },
    href: "/gallery",
    image: "/hero-gate.png",
  },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^\d{2}:\d{2}$/;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function pair(value: unknown): Localized | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<Localized>;
  const ar = text(row.ar, 400);
  const en = text(row.en, 400);
  if (!ar || !en) return null;
  return { ar, en };
}

export function cleanEmail(value: string) {
  const email = value.trim().toLowerCase();
  return emailPattern.test(email) && email.length <= 120 ? email : "";
}

export function normalizeTraining(value: unknown): TrainingApp | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<TrainingApp>;
  const email = cleanEmail(String(row.email || ""));
  const name = text(row.name, 80);
  if (!text(row.id, 80) || !text(row.pharmacyId, 80) || !email || !name) return null;
  if (row.status !== "pending" && row.status !== "accepted" && row.status !== "declined") return null;
  return {
    id: text(row.id, 80),
    pharmacyId: text(row.pharmacyId, 80),
    email,
    name,
    note: text(row.note, 400),
    status: row.status,
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
  };
}

export function normalizeVoice(value: unknown): VoiceNote | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<VoiceNote>;
  const email = cleanEmail(String(row.email || ""));
  const subject = text(row.subject, 120);
  const body = text(row.body, 1200);
  if (!text(row.id, 80) || !email || !subject || !body) return null;
  if (row.status !== "new" && row.status !== "review" && row.status !== "closed") return null;
  return {
    id: text(row.id, 80),
    email,
    subject,
    body,
    status: row.status,
    reply: text(row.reply, 600),
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
  };
}

export function normalizeEvent(value: unknown): CalendarEvent | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<CalendarEvent>;
  const title = pair(row.title);
  const place = pair(row.place);
  const detail = pair(row.detail);
  const date = text(row.date, 10);
  const time = text(row.time, 5);
  if (!text(row.id, 80) || !title || !place || !detail || !datePattern.test(date) || !timePattern.test(time)) return null;
  if (row.kind !== "lecture" && row.kind !== "workshop" && row.kind !== "activity" && row.kind !== "conference") return null;
  return { id: text(row.id, 80), date, time, kind: row.kind, title, place, detail };
}

export function normalizeLibrary(value: unknown): LibraryItem | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<LibraryItem>;
  const title = pair(row.title);
  const summary = pair(row.summary);
  const href = text(row.href, 180);
  const image = text(row.image, 180);
  const date = text(row.date, 10);
  if (!text(row.id, 80) || !title || !summary || !datePattern.test(date)) return null;
  if (row.kind !== "program" && row.kind !== "summary" && row.kind !== "photos" && row.kind !== "review" && row.kind !== "research") return null;
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  if (!image.startsWith("/") || image.startsWith("//")) return null;
  return { id: text(row.id, 80), date, kind: row.kind, title, summary, href, image };
}

export function normalizeContact(value: unknown): ContactMessage | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<ContactMessage>;
  const email = cleanEmail(String(row.email || ""));
  const name = text(row.name, 80);
  const topic = text(row.topic, 80);
  const body = text(row.body, 1200);
  if (!text(row.id, 80) || !email || !name || !topic || !body) return null;
  if (row.status !== "new" && row.status !== "review" && row.status !== "closed") return null;
  return {
    id: text(row.id, 80),
    name,
    email,
    topic,
    body,
    status: row.status,
    reply: text(row.reply, 600),
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
  };
}

export function readDesk(raw: string | null): DeskState {
  if (!raw) return { training: [], voice: [], contact: [], events: seedEvents, library: seedLibrary };
  try {
    const parsed = JSON.parse(raw) as Partial<DeskState>;
    const events = Array.isArray(parsed.events) ? parsed.events.map(normalizeEvent).filter((row): row is CalendarEvent => row !== null) : seedEvents;
    const library = Array.isArray(parsed.library) ? parsed.library.map(normalizeLibrary).filter((row): row is LibraryItem => row !== null) : seedLibrary;
    return {
      training: Array.isArray(parsed.training) ? parsed.training.map(normalizeTraining).filter((row): row is TrainingApp => row !== null) : [],
      voice: Array.isArray(parsed.voice) ? parsed.voice.map(normalizeVoice).filter((row): row is VoiceNote => row !== null) : [],
      contact: Array.isArray(parsed.contact) ? parsed.contact.map(normalizeContact).filter((row): row is ContactMessage => row !== null) : [],
      events: events.length ? events : seedEvents,
      library: library.length ? library : seedLibrary,
    };
  } catch {
    return { training: [], voice: [], contact: [], events: seedEvents, library: seedLibrary };
  }
}
