import type { Localized } from "./pharmacy-directory";

export type EventPass = {
  id: string;
  eventId: string;
  email: string;
  name: string;
  attended: boolean;
  createdAt: string;
};

export type Certificate = {
  id: string;
  name: string;
  email: string;
  title: Localized;
  year: string;
  source: "conference" | "event";
  sourceId: string;
  issuedAt: string;
  revoked: boolean;
};

export type PollOption = {
  id: string;
  label: Localized;
};

export type Poll = {
  id: string;
  question: Localized;
  options: PollOption[];
  open: boolean;
  status: "draft" | "published";
};

export type PollVote = {
  pollId: string;
  email: string;
  optionId: string;
};

export type HistoryItem = {
  id: string;
  year: string;
  title: Localized;
  body: Localized;
};

export type AchievementKind = "activity" | "conference" | "training" | "volunteer" | "research";

export type Achievement = {
  id: string;
  email: string;
  title: Localized;
  kind: AchievementKind;
  status: "pending" | "approved";
  createdAt: string;
};

export type CampusState = {
  passes: EventPass[];
  certificates: Certificate[];
  polls: Poll[];
  votes: PollVote[];
  history: HistoryItem[];
  achievements: Achievement[];
  openEvents: string[];
};

export const campusKey = "psf-campus-v1";

export const seedPolls: Poll[] = [
  {
    id: "poll-workshop",
    question: {
      ar: "استطلاع تجريبي: أي ورشة تفضّل في الفصل القادم؟",
      en: "Sample poll: which workshop do you prefer next term?",
    },
    options: [
      { id: "talk", label: { ar: "مهارات التواصل", en: "Communication skills" } },
      { id: "review", label: { ar: "جلسة مراجعة أكاديمية", en: "Academic review session" } },
      { id: "visit", label: { ar: "زيارة علمية", en: "Scientific visit" } },
    ],
    open: true,
    status: "published",
  },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function pair(value: unknown, max = 240): Localized | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<Localized>;
  const ar = text(row.ar, max);
  const en = text(row.en, max);
  if (!ar || !en) return null;
  return { ar, en };
}

export function cleanEmail(value: string) {
  const email = value.trim().toLowerCase();
  return emailPattern.test(email) && email.length <= 120 ? email : "";
}

export function normalizePass(value: unknown): EventPass | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<EventPass>;
  const email = cleanEmail(String(row.email || ""));
  const name = text(row.name, 80);
  if (!text(row.id, 80) || !text(row.eventId, 80) || !email || !name) return null;
  return {
    id: text(row.id, 80),
    eventId: text(row.eventId, 80),
    email,
    name,
    attended: row.attended === true,
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
  };
}

export function normalizeCertificate(value: unknown): Certificate | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<Certificate>;
  const email = cleanEmail(String(row.email || ""));
  const name = text(row.name, 80);
  const title = pair(row.title);
  if (!text(row.id, 80) || !email || !name || !title || !text(row.year, 8) || !text(row.sourceId, 80)) return null;
  if (row.source !== "conference" && row.source !== "event") return null;
  return {
    id: text(row.id, 80),
    name,
    email,
    title,
    year: text(row.year, 8),
    source: row.source,
    sourceId: text(row.sourceId, 80),
    issuedAt: text(row.issuedAt, 40) || new Date().toISOString(),
    revoked: row.revoked === true,
  };
}

export function normalizePoll(value: unknown): Poll | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<Poll>;
  const question = pair(row.question);
  const options = Array.isArray(row.options)
    ? row.options.map((item) => {
      if (!item || typeof item !== "object") return null;
      const option = item as Partial<PollOption>;
      const label = pair(option.label, 80);
      const id = text(option.id, 40);
      return id && label ? { id, label } : null;
    }).filter((item): item is PollOption => item !== null)
    : [];
  if (!text(row.id, 80) || !question || options.length < 2) return null;
  if (row.status !== "draft" && row.status !== "published") return null;
  return { id: text(row.id, 80), question, options, open: row.open !== false, status: row.status };
}

export function normalizeVote(value: unknown): PollVote | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<PollVote>;
  const email = cleanEmail(String(row.email || ""));
  if (!text(row.pollId, 80) || !email || !text(row.optionId, 40)) return null;
  return { pollId: text(row.pollId, 80), email, optionId: text(row.optionId, 40) };
}

export function normalizeHistory(value: unknown): HistoryItem | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<HistoryItem>;
  const title = pair(row.title);
  const body = pair(row.body, 600);
  const year = text(row.year, 12);
  if (!text(row.id, 80) || !year || !title || !body) return null;
  return { id: text(row.id, 80), year, title, body };
}

export function normalizeAchievement(value: unknown): Achievement | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<Achievement>;
  const email = cleanEmail(String(row.email || ""));
  const title = pair(row.title, 120);
  if (!text(row.id, 80) || !email || !title) return null;
  if (row.kind !== "activity" && row.kind !== "conference" && row.kind !== "training" && row.kind !== "volunteer" && row.kind !== "research") return null;
  if (row.status !== "pending" && row.status !== "approved") return null;
  return {
    id: text(row.id, 80),
    email,
    title,
    kind: row.kind,
    status: row.status,
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
  };
}

export function emptyCampus(): CampusState {
  return { passes: [], certificates: [], polls: seedPolls, votes: [], history: [], achievements: [], openEvents: [] };
}

export function readCampus(raw: string | null): CampusState {
  if (!raw) return emptyCampus();
  try {
    const parsed = JSON.parse(raw) as Partial<CampusState>;
    const polls = Array.isArray(parsed.polls) ? parsed.polls.map(normalizePoll).filter((row): row is Poll => row !== null) : seedPolls;
    return {
      passes: Array.isArray(parsed.passes) ? parsed.passes.map(normalizePass).filter((row): row is EventPass => row !== null) : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates.map(normalizeCertificate).filter((row): row is Certificate => row !== null) : [],
      polls: polls.length ? polls : seedPolls,
      votes: Array.isArray(parsed.votes) ? parsed.votes.map(normalizeVote).filter((row): row is PollVote => row !== null) : [],
      history: Array.isArray(parsed.history) ? parsed.history.map(normalizeHistory).filter((row): row is HistoryItem => row !== null) : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements.map(normalizeAchievement).filter((row): row is Achievement => row !== null) : [],
      openEvents: Array.isArray(parsed.openEvents) ? parsed.openEvents.filter((id): id is string => typeof id === "string" && id.length > 0 && id.length <= 80) : [],
    };
  } catch {
    return emptyCampus();
  }
}
