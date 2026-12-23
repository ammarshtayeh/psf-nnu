export type AtsStatus = "pending" | "review" | "accepted" | "declined";
export type AtsKind = "job" | "pharmacy";

export type AtsApplication = {
  id: string;
  email: string;
  name: string;
  kind: AtsKind;
  targetId: string;
  targetTitle: string;
  note: string;
  status: AtsStatus;
  createdAt: string;
};

export const atsKey = "psf-ats-v1";

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function normalizeApplication(value: unknown): AtsApplication | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<AtsApplication>;
  const email = text(row.email, 120).toLowerCase();
  const name = text(row.name, 80);
  const targetId = text(row.targetId, 80);
  const targetTitle = text(row.targetTitle, 120);
  if (!text(row.id, 80) || !email || !name || !targetId || !targetTitle) return null;
  if (row.kind !== "job" && row.kind !== "pharmacy") return null;
  if (row.status !== "pending" && row.status !== "review" && row.status !== "accepted" && row.status !== "declined") return null;
  return {
    id: text(row.id, 80),
    email,
    name,
    kind: row.kind,
    targetId,
    targetTitle,
    note: text(row.note, 400),
    status: row.status,
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
  };
}

export function readApplications(raw: string | null): AtsApplication[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeApplication).filter((row): row is AtsApplication => row !== null);
  } catch {
    return [];
  }
}
