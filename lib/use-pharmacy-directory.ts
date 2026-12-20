"use client";

import { useEffect, useState } from "react";
import { useAuth } from "./auth";
import { normalizePharmacy, pharmacies, type Pharmacy } from "./pharmacy-directory";

const key = "psf-pharmacy-directory-v1";

function read(raw: string | null) {
  if (raw === null) return pharmacies;
  try {
    const value: unknown = JSON.parse(raw);
    const rows = Array.isArray(value) ? value.map(normalizePharmacy) : [];
    if (rows.every((item) => item) && new Set(rows.map((item) => item!.id)).size === rows.length) {
      return rows as Pharmacy[];
    }
  } catch {
    // Keep the published examples if the stored JSON cannot be read.
  }
  return pharmacies;
}

export function usePharmacyDirectory() {
  const { session } = useAuth();
  const [rows, setRows] = useState<Pharmacy[]>(pharmacies);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setRows(read(localStorage.getItem(key)));
    } catch {
      // The public directory still works when browser storage is unavailable.
    } finally {
      setReady(true);
    }
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setRows(read(event.newValue));
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function update(change: (current: Pharmacy[]) => Pharmacy[]) {
    if (!ready || session?.role !== "admin") return false;
    try {
      const current = read(localStorage.getItem(key));
      const normalized = change(current).map(normalizePharmacy);
      if (normalized.some((item) => !item)) return false;
      const next = normalized as Pharmacy[];
      if (new Set(next.map((item) => item.id)).size !== next.length) return false;
      localStorage.setItem(key, JSON.stringify(next));
      setRows(next);
      return true;
    } catch {
      return false;
    }
  }

  return { rows, ready, update };
}
