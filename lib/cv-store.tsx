"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { cvKey, normalizeCv, readCvs, type CvRecord } from "./cv";

type CvApi = {
  ready: boolean;
  records: CvRecord[];
  saveCv: (record: CvRecord) => boolean;
  cvFor: (email: string) => CvRecord | undefined;
};

const Ctx = createContext<CvApi | null>(null);

export function CvProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<CvRecord[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setRecords(readCvs(localStorage.getItem(cvKey)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(cvKey, JSON.stringify(records));
  }, [records, ready]);

  const api = useMemo<CvApi>(() => ({
    ready,
    records,
    saveCv(record) {
      const next = normalizeCv({ ...record, updatedAt: new Date().toISOString() });
      if (!next) return false;
      setRecords((current) => [next, ...current.filter((item) => item.email !== next.email)]);
      return true;
    },
    cvFor(email) {
      const key = email.trim().toLowerCase();
      return records.find((item) => item.email === key);
    },
  }), [records, ready]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useCv() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useCv must be used inside CvProvider");
  return value;
}
