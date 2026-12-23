"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { atsKey, readApplications, type AtsApplication, type AtsKind, type AtsStatus } from "./ats";

type AtsApi = {
  ready: boolean;
  applications: AtsApplication[];
  apply: (row: { email: string; name: string; kind: AtsKind; targetId: string; targetTitle: string; note: string }) => "saved" | "duplicate" | "invalid";
  setStatus: (id: string, status: AtsStatus) => void;
};

const Ctx = createContext<AtsApi | null>(null);

export function AtsProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<AtsApplication[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setApplications(readApplications(localStorage.getItem(atsKey)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(atsKey, JSON.stringify(applications));
  }, [applications, ready]);

  const api = useMemo<AtsApi>(() => ({
    ready,
    applications,
    apply(row) {
      const email = row.email.trim().toLowerCase();
      const name = row.name.trim().slice(0, 80);
      const targetId = row.targetId.trim();
      const targetTitle = row.targetTitle.trim().slice(0, 120);
      if (!email || !name || !targetId || !targetTitle) return "invalid";
      if (applications.some((item) => item.email === email && item.kind === row.kind && item.targetId === targetId && item.status !== "declined")) {
        return "duplicate";
      }
      setApplications((current) => [{
        id: `ap-${Date.now()}`,
        email,
        name,
        kind: row.kind,
        targetId,
        targetTitle,
        note: row.note.trim().slice(0, 400),
        status: "pending",
        createdAt: new Date().toISOString(),
      }, ...current]);
      return "saved";
    },
    setStatus(id, status) {
      setApplications((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
    },
  }), [applications, ready]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useAts() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useAts must be used inside AtsProvider");
  return value;
}
