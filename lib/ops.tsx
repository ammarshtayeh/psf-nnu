"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { scrubValue } from "./scrub";

export type MemberApp = {
  id: string;
  name: string;
  email: string;
  track: string;
  status: "pending" | "active";
  year: string;
  renewed: boolean;
};

export type ConfReg = {
  id: string;
  name: string;
  email: string;
  attended: boolean;
};

export type LedgerLine = {
  id: string;
  label: string;
  amount: string;
  scope: string;
};

type Ops = {
  ready: boolean;
  members: MemberApp[];
  regs: ConfReg[];
  ledger: LedgerLine[];
  apply: (row: Omit<MemberApp, "id" | "status" | "renewed">) => void;
  approve: (id: string) => void;
  renew: (id: string) => void;
  register: (row: Omit<ConfReg, "id" | "attended">) => string;
  attend: (id: string) => void;
  addLine: (row: Omit<LedgerLine, "id">) => void;
  removeLine: (id: string) => void;
};

const Ctx = createContext<Ops | null>(null);
const KEY = "psf-ops-v1";

export function OpsProvider({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<MemberApp[]>([]);
  const [regs, setRegs] = useState<ConfReg[]>([]);
  const [ledger, setLedger] = useState<LedgerLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const parsed = scrubValue(JSON.parse(raw) as { members?: MemberApp[]; regs?: ConfReg[]; ledger?: LedgerLine[] });
        setMembers(parsed.members ?? []);
        setRegs(parsed.regs ?? []);
        setLedger(parsed.ledger ?? []);
      } catch {
        /* keep empty */
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify({ members, regs, ledger }));
  }, [members, regs, ledger, ready]);

  const api = useMemo<Ops>(
    () => ({
      ready,
      members,
      regs,
      ledger,
      apply: (row) =>
        setMembers((current) => [{ ...row, id: `m-${Date.now()}`, status: "pending", renewed: false }, ...current]),
      approve: (id) =>
        setMembers((current) => current.map((row) => (row.id === id ? { ...row, status: "active" } : row))),
      renew: (id) => setMembers((current) => current.map((row) => (row.id === id ? { ...row, renewed: true } : row))),
      register: (row) => {
        const id = `c-${Date.now()}`;
        setRegs((current) => [{ ...row, id, attended: false }, ...current]);
        return id;
      },
      attend: (id) => setRegs((current) => current.map((row) => (row.id === id ? { ...row, attended: true } : row))),
      addLine: (row) => setLedger((current) => [{ ...row, id: `f-${Date.now()}` }, ...current]),
      removeLine: (id) => setLedger((current) => current.filter((row) => row.id !== id)),
    }),
    [members, regs, ledger, ready],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useOps() {
  const value = useContext(Ctx);
  if (!value) throw new Error("ops missing");
  return value;
}
