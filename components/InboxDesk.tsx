"use client";

import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { usePharmacyIntake } from "@/lib/pharmacy-intake-store";

type Row = {
  id: string;
  when: string;
  kind: string;
  title: string;
  status: string;
  tab: "members" | "trainingApps" | "pharmacyIntake" | "voice" | "contact";
};

function stamp(id: string, createdAt?: string) {
  if (createdAt) return createdAt;
  const time = Number(id.split("-").at(-1));
  return Number.isFinite(time) ? new Date(time).toISOString() : "";
}

export function InboxDesk({ onOpen }: { onOpen: (tab: Row["tab"]) => void }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { members } = useOps();
  const { training, voice, contact } = useDesk();
  const intake = usePharmacyIntake();
  const rows: Row[] = [
    ...members.filter((item) => item.status === "pending").map((item) => ({
      id: item.id,
      when: stamp(item.id),
      kind: ar ? "انتساب" : "Membership",
      title: item.name,
      status: ar ? "بانتظار الاعتماد" : "Waiting for approval",
      tab: "members" as const,
    })),
    ...training.filter((item) => item.status === "pending").map((item) => ({
      id: item.id,
      when: item.createdAt,
      kind: ar ? "تدريب" : "Training",
      title: item.name,
      status: ar ? "قيد المراجعة" : "Under review",
      tab: "trainingApps" as const,
    })),
    ...voice.filter((item) => item.status !== "closed").map((item) => ({
      id: item.id,
      when: item.createdAt,
      kind: ar ? "صوت الطالب" : "Student voice",
      title: item.subject,
      status: item.status === "new" ? (ar ? "جديدة" : "New") : ar ? "قيد المتابعة" : "In follow-up",
      tab: "voice" as const,
    })),
    ...intake.rows.filter((item) => item.status === "pending").map((item) => ({
      id: item.id,
      when: item.createdAt,
      kind: ar ? "صيدلية" : "Pharmacy",
      title: item.nameAr,
      status: ar ? "بانتظار الاعتماد" : "Waiting for approval",
      tab: "pharmacyIntake" as const,
    })),
    ...contact.filter((item) => item.status !== "closed").map((item) => ({
      id: item.id,
      when: item.createdAt,
      kind: ar ? "تواصل" : "Contact",
      title: item.name,
      status: item.status === "new" ? (ar ? "جديدة" : "New") : ar ? "قيد المتابعة" : "In follow-up",
      tab: "contact" as const,
    })),
  ].sort((a, b) => b.when.localeCompare(a.when));

  return (
    <div className="editor">
      <h1 className="display">{ar ? "صندوق الوارد" : "Inbox"}</h1>
      <p className="muted">{ar ? "الطلبات المفتوحة من الانتساب والتدريب والصيدليات وصوت الطالب والتواصل، مرتبة من الأحدث." : "Open membership, training, pharmacy, student-voice, and contact items, newest first."}</p>
      {rows.length === 0 && <p className="note">{ar ? "لا توجد طلبات مفتوحة." : "There are no open items."}</p>}
      {rows.map((row) => (
        <article className="editor-card" key={row.id}>
          <small>{row.kind} · {row.when ? row.when.slice(0, 10) : ""}</small>
          <strong>{row.title}</strong>
          <span>{row.status}</span>
          <button className="btn" type="button" onClick={() => onOpen(row.tab)}>{ar ? "افتح الطلب" : "Open the item"}</button>
        </article>
      ))}
    </div>
  );
}
