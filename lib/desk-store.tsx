"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  cleanEmail,
  deskKey,
  normalizeEvent,
  normalizeLibrary,
  readDesk,
  type CalendarEvent,
  type ContactMessage,
  type DeskState,
  type LibraryItem,
  type TrainingStatus,
  type VoiceStatus,
} from "./desk";

type DeskApi = DeskState & {
  ready: boolean;
  applyTraining: (row: { pharmacyId: string; email: string; name: string; note: string }) => "saved" | "duplicate" | "invalid";
  setTrainingStatus: (id: string, status: TrainingStatus) => void;
  sendVoice: (row: { email: string; subject: string; body: string }) => boolean;
  updateVoice: (id: string, status: VoiceStatus, reply: string) => void;
  sendContact: (row: { name: string; email: string; topic: string; body: string }) => boolean;
  updateContact: (id: string, status: VoiceStatus, reply: string) => void;
  saveEvent: (row: CalendarEvent) => boolean;
  removeEvent: (id: string) => void;
  saveMaterial: (row: LibraryItem) => boolean;
  removeMaterial: (id: string) => void;
};

const Ctx = createContext<DeskApi | null>(null);

/**
 * Front-end store for the member desk, training requests, student voice,
 * the activity calendar, and the materials library.
 * Replace the localStorage reads and writes with API calls when the server exists.
 */
export function DeskProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DeskState>(() => readDesk(null));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(readDesk(localStorage.getItem(deskKey)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(deskKey, JSON.stringify(state));
  }, [state, ready]);

  const api = useMemo<DeskApi>(() => ({
    ...state,
    ready,
    applyTraining(row) {
      const email = cleanEmail(row.email);
      const name = row.name.trim().slice(0, 80);
      const pharmacyId = row.pharmacyId.trim();
      if (!email || !name || !pharmacyId) return "invalid";
      if (state.training.some((item) => item.email === email && item.pharmacyId === pharmacyId && item.status !== "declined")) return "duplicate";
      setState((current) => ({
        ...current,
        training: [{
          id: `tr-${Date.now()}`,
          pharmacyId,
          email,
          name,
          note: row.note.trim().slice(0, 400),
          status: "pending",
          createdAt: new Date().toISOString(),
        }, ...current.training],
      }));
      return "saved";
    },
    setTrainingStatus(id, status) {
      setState((current) => ({
        ...current,
        training: current.training.map((item) => (item.id === id ? { ...item, status } : item)),
      }));
    },
    sendVoice(row) {
      const email = cleanEmail(row.email);
      const subject = row.subject.trim().slice(0, 120);
      const body = row.body.trim().slice(0, 1200);
      if (!email || !subject || !body) return false;
      setState((current) => ({
        ...current,
        voice: [{
          id: `vc-${Date.now()}`,
          email,
          subject,
          body,
          status: "new",
          reply: "",
          createdAt: new Date().toISOString(),
        }, ...current.voice],
      }));
      return true;
    },
    updateVoice(id, status, reply) {
      setState((current) => ({
        ...current,
        voice: current.voice.map((item) => (item.id === id ? { ...item, status, reply: reply.trim().slice(0, 600) } : item)),
      }));
    },
    sendContact(row) {
      const email = cleanEmail(row.email);
      const name = row.name.trim().slice(0, 80);
      const topic = row.topic.trim().slice(0, 80);
      const body = row.body.trim().slice(0, 1200);
      if (!email || !name || !topic || !body) return false;
      const next: ContactMessage = {
        id: `ct-${Date.now()}`,
        name,
        email,
        topic,
        body,
        status: "new",
        reply: "",
        createdAt: new Date().toISOString(),
      };
      setState((current) => ({ ...current, contact: [next, ...current.contact] }));
      return true;
    },
    updateContact(id, status, reply) {
      setState((current) => ({
        ...current,
        contact: current.contact.map((item) => (item.id === id ? { ...item, status, reply: reply.trim().slice(0, 600) } : item)),
      }));
    },
    saveEvent(row) {
      const next = normalizeEvent(row);
      if (!next) return false;
      setState((current) => ({
        ...current,
        events: [next, ...current.events.filter((item) => item.id !== next.id)].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
      }));
      return true;
    },
    removeEvent(id) {
      setState((current) => ({ ...current, events: current.events.filter((item) => item.id !== id) }));
    },
    saveMaterial(row) {
      const next = normalizeLibrary(row);
      if (!next) return false;
      setState((current) => ({
        ...current,
        library: [next, ...current.library.filter((item) => item.id !== next.id)],
      }));
      return true;
    },
    removeMaterial(id) {
      setState((current) => ({ ...current, library: current.library.filter((item) => item.id !== id) }));
    },
  }), [state, ready]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useDesk() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useDesk must be used inside DeskProvider");
  return value;
}
