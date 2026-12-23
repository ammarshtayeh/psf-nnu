export type CvMode = "built" | "file";

export type CvRecord = {
  email: string;
  mode: CvMode;
  fullName: string;
  phone: string;
  city: string;
  summary: string;
  education: string;
  experience: string;
  skills: string;
  fileName: string;
  fileType: string;
  fileData: string;
  updatedAt: string;
};

export const cvKey = "psf-cv-v1";
export const maxCvBytes = 400_000;
export const cvFileTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function normalizeCv(value: unknown): CvRecord | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<CvRecord>;
  const email = text(row.email, 120).toLowerCase();
  const fullName = text(row.fullName, 80);
  if (!email || !fullName) return null;
  if (row.mode !== "built" && row.mode !== "file") return null;
  const fileData = typeof row.fileData === "string" ? row.fileData : "";
  if (row.mode === "file" && (!fileData.startsWith("data:") || fileData.length > maxCvBytes * 2)) return null;
  if (row.mode === "built" && !text(row.education, 600)) return null;
  return {
    email,
    mode: row.mode,
    fullName,
    phone: text(row.phone, 30),
    city: text(row.city, 60),
    summary: text(row.summary, 600),
    education: text(row.education, 600),
    experience: text(row.experience, 800),
    skills: text(row.skills, 400),
    fileName: text(row.fileName, 120),
    fileType: text(row.fileType, 120),
    fileData: row.mode === "file" ? fileData : "",
    updatedAt: text(row.updatedAt, 40) || new Date().toISOString(),
  };
}

export function readCvs(raw: string | null): CvRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeCv).filter((row): row is CvRecord => row !== null);
  } catch {
    return [];
  }
}

export function cvReady(record: CvRecord | undefined) {
  if (!record) return false;
  if (record.mode === "file") return Boolean(record.fileName && record.fileData);
  return Boolean(record.fullName && record.education);
}
