import { palestineCities } from "./palestine-cities";

export const pharmacyIntakeKey = "psf-pharmacy-intake-v1";

export type IntakeStatus = "pending" | "approved" | "rejected";

export type PharmacyIntake = {
  id: string;
  nameAr: string;
  nameEn: string;
  addressAr: string;
  addressEn: string;
  cityId: string;
  phone: string;
  email: string;
  about: string;
  acceptsTraining: boolean;
  lat: number;
  lon: number;
  source: string;
  status: IntakeStatus;
  createdAt: string;
  pharmacyId: string;
};

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function normalizeIntake(value: unknown): PharmacyIntake | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<PharmacyIntake>;
  const nameAr = text(row.nameAr, 150);
  const addressAr = text(row.addressAr, 240);
  const cityId = text(row.cityId, 40);
  if (!nameAr || !addressAr || !palestineCities.some((city) => city.id === cityId)) return null;
  if (typeof row.lat !== "number" || !Number.isFinite(row.lat) || Math.abs(row.lat) > 90) return null;
  if (typeof row.lon !== "number" || !Number.isFinite(row.lon) || Math.abs(row.lon) > 180) return null;
  if (row.status !== "pending" && row.status !== "approved" && row.status !== "rejected") return null;
  const id = text(row.id, 80);
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) return null;
  return {
    id,
    nameAr,
    nameEn: text(row.nameEn, 150),
    addressAr,
    addressEn: text(row.addressEn, 240),
    cityId,
    phone: text(row.phone, 40),
    email: text(row.email, 120),
    about: text(row.about, 600),
    acceptsTraining: row.acceptsTraining === true,
    lat: row.lat,
    lon: row.lon,
    source: text(row.source, 2048),
    status: row.status,
    createdAt: text(row.createdAt, 40) || new Date().toISOString(),
    pharmacyId: text(row.pharmacyId, 80),
  };
}

export function readIntakes(raw: string | null): PharmacyIntake[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeIntake).filter((row): row is PharmacyIntake => row !== null);
  } catch {
    return [];
  }
}
