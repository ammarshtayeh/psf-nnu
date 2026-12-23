"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { pharmacyPlaceholder, type Pharmacy } from "./pharmacy-directory";
import { palestineCities } from "./palestine-cities";
import { pharmacyIntakeKey, readIntakes, type PharmacyIntake } from "./pharmacy-intake";

type Draft = Omit<PharmacyIntake, "id" | "status" | "createdAt" | "pharmacyId">;

type Api = {
  ready: boolean;
  rows: PharmacyIntake[];
  submit: (draft: Draft) => "saved" | "invalid";
  setStatus: (id: string, status: "approved" | "rejected", pharmacyId?: string) => void;
};

const Ctx = createContext<Api | null>(null);

function write(rows: PharmacyIntake[]) {
  localStorage.setItem(pharmacyIntakeKey, JSON.stringify(rows));
  window.dispatchEvent(new Event("psf-pharmacy-intake"));
}

export function toPharmacy(row: PharmacyIntake): Pharmacy | null {
  const city = palestineCities.find((item) => item.id === row.cityId);
  if (!city) return null;
  const contact = [row.phone, row.email].filter(Boolean).join(" · ");
  const aboutAr = [row.about, contact].filter(Boolean).join("\n");
  const source = row.source.startsWith("https://") ? row.source : "https://psf-nnu.vercel.app/pharmacy/join";
  return {
    id: row.pharmacyId || `join-${row.id}`,
    name: { ar: row.nameAr, en: row.nameEn || row.nameAr },
    address: { ar: row.addressAr, en: row.addressEn || row.addressAr },
    about: { ar: aboutAr, en: aboutAr },
    city: { ar: city.ar, en: city.en },
    acceptsTraining: row.acceptsTraining,
    image: pharmacyPlaceholder,
    lat: row.lat,
    lon: row.lon,
    source,
  };
}

export function PharmacyIntakeProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<PharmacyIntake[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = () => setRows(readIntakes(localStorage.getItem(pharmacyIntakeKey)));
    load();
    setReady(true);
    window.addEventListener("storage", load);
    window.addEventListener("psf-pharmacy-intake", load);
    return () => {
      window.removeEventListener("storage", load);
      window.removeEventListener("psf-pharmacy-intake", load);
    };
  }, []);

  const api = useMemo<Api>(() => ({
    ready,
    rows,
    submit(draft) {
      const row = {
        ...draft,
        id: `in-${Date.now()}`,
        status: "pending" as const,
        createdAt: new Date().toISOString(),
        pharmacyId: "",
      };
      const next = readIntakes(JSON.stringify([row, ...rows]));
      if (!next.some((item) => item.id === row.id)) return "invalid";
      write(next);
      setRows(next);
      return "saved";
    },
    setStatus(id, status, pharmacyId = "") {
      const next = rows.map((item) => (item.id === id ? { ...item, status, pharmacyId: pharmacyId || item.pharmacyId } : item));
      write(next);
      setRows(next);
    },
  }), [ready, rows]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function usePharmacyIntake() {
  const value = useContext(Ctx);
  if (!value) throw new Error("usePharmacyIntake must be used inside PharmacyIntakeProvider");
  return value;
}
