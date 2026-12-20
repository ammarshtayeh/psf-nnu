"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  campusKey,
  cleanEmail,
  normalizeHistory,
  normalizePoll,
  readCampus,
  type Achievement,
  type AchievementKind,
  type CampusState,
  type Certificate,
  type HistoryItem,
  type Poll,
} from "./campus";
import type { Localized } from "./pharmacy-directory";

type CampusApi = CampusState & {
  ready: boolean;
  setEventOpen: (eventId: string, open: boolean) => void;
  registerEvent: (row: { eventId: string; email: string; name: string }) => "saved" | "duplicate" | "closed" | "invalid";
  attendPass: (id: string) => EventPassAttend | null;
  issueCertificate: (row: Omit<Certificate, "id" | "issuedAt" | "revoked">) => Certificate;
  revokeCertificate: (id: string) => void;
  savePoll: (row: Poll) => boolean;
  vote: (row: { pollId: string; email: string; optionId: string }) => "saved" | "duplicate" | "closed" | "invalid";
  saveHistory: (row: HistoryItem) => boolean;
  removeHistory: (id: string) => void;
  submitAchievement: (row: { email: string; title: Localized; kind: AchievementKind }) => boolean;
  setAchievementStatus: (id: string, status: Achievement["status"]) => void;
};

type EventPassAttend = { passId: string; email: string; name: string; eventId: string };

const Ctx = createContext<CampusApi | null>(null);

export function CampusProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CampusState>(() => readCampus(null));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(readCampus(localStorage.getItem(campusKey)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(campusKey, JSON.stringify(state));
  }, [state, ready]);

  const api = useMemo<CampusApi>(() => ({
    ...state,
    ready,
    setEventOpen(eventId, open) {
      setState((current) => ({
        ...current,
        openEvents: open
          ? [...new Set([...current.openEvents, eventId])]
          : current.openEvents.filter((id) => id !== eventId),
      }));
    },
    registerEvent(row) {
      const email = cleanEmail(row.email);
      const name = row.name.trim().slice(0, 80);
      if (!email || !name || !row.eventId) return "invalid";
      if (!state.openEvents.includes(row.eventId)) return "closed";
      if (state.passes.some((item) => item.eventId === row.eventId && item.email === email)) return "duplicate";
      setState((current) => ({
        ...current,
        passes: [{
          id: `ep-${Date.now()}`,
          eventId: row.eventId,
          email,
          name,
          attended: false,
          createdAt: new Date().toISOString(),
        }, ...current.passes],
      }));
      return "saved";
    },
    attendPass(id) {
      const pass = state.passes.find((item) => item.id === id);
      if (!pass) return null;
      setState((current) => ({
        ...current,
        passes: current.passes.map((item) => (item.id === id ? { ...item, attended: true } : item)),
      }));
      return { passId: pass.id, email: pass.email, name: pass.name, eventId: pass.eventId };
    },
    issueCertificate(row) {
      const existing = state.certificates.find((item) => item.source === row.source && item.sourceId === row.sourceId && item.email === row.email && !item.revoked);
      if (existing) return existing;
      const next: Certificate = {
        ...row,
        id: `cert-${Date.now()}`,
        issuedAt: new Date().toISOString(),
        revoked: false,
      };
      setState((current) => ({ ...current, certificates: [next, ...current.certificates] }));
      return next;
    },
    revokeCertificate(id) {
      setState((current) => ({
        ...current,
        certificates: current.certificates.map((item) => (item.id === id ? { ...item, revoked: true } : item)),
      }));
    },
    savePoll(row) {
      const next = normalizePoll(row);
      if (!next) return false;
      setState((current) => ({
        ...current,
        polls: [next, ...current.polls.filter((item) => item.id !== next.id)],
      }));
      return true;
    },
    vote(row) {
      const email = cleanEmail(row.email);
      const poll = state.polls.find((item) => item.id === row.pollId);
      if (!email || !poll || poll.status !== "published") return "invalid";
      if (!poll.open) return "closed";
      if (!poll.options.some((item) => item.id === row.optionId)) return "invalid";
      if (state.votes.some((item) => item.pollId === row.pollId && item.email === email)) return "duplicate";
      setState((current) => ({
        ...current,
        votes: [...current.votes, { pollId: row.pollId, email, optionId: row.optionId }],
      }));
      return "saved";
    },
    saveHistory(row) {
      const next = normalizeHistory(row);
      if (!next) return false;
      setState((current) => ({
        ...current,
        history: [next, ...current.history.filter((item) => item.id !== next.id)].sort((a, b) => b.year.localeCompare(a.year)),
      }));
      return true;
    },
    removeHistory(id) {
      setState((current) => ({ ...current, history: current.history.filter((item) => item.id !== id) }));
    },
    submitAchievement(row) {
      const email = cleanEmail(row.email);
      const ar = row.title.ar.trim().slice(0, 120);
      const en = row.title.en.trim().slice(0, 120);
      if (!email || !ar || !en) return false;
      setState((current) => ({
        ...current,
        achievements: [{
          id: `ach-${Date.now()}`,
          email,
          title: { ar, en },
          kind: row.kind,
          status: "pending",
          createdAt: new Date().toISOString(),
        }, ...current.achievements],
      }));
      return true;
    },
    setAchievementStatus(id, status) {
      setState((current) => ({
        ...current,
        achievements: current.achievements.map((item) => (item.id === id ? { ...item, status } : item)),
      }));
    },
  }), [state, ready]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useCampus() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useCampus must be used inside CampusProvider");
  return value;
}
