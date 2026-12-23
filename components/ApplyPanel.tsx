"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { useAts } from "@/lib/ats-store";
import { cvReady } from "@/lib/cv";
import { useCv } from "@/lib/cv-store";
import { useI18n } from "@/lib/i18n";
import type { AtsKind } from "@/lib/ats";
import { PrivacyNote } from "./PrivacyNote";

export function ApplyPanel({ kind, targetId, targetTitle, demo }: {
  kind: AtsKind;
  targetId: string;
  targetTitle: string;
  demo?: boolean;
}) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const { session } = useAuth();
  const { cvFor, ready: cvReadyState } = useCv();
  const { applications, apply } = useAts();
  const [status, setStatus] = useState("");
  const cv = session ? cvFor(session.email) : undefined;
  const mine = session
    ? applications.find((item) => item.email === session.email && item.kind === kind && item.targetId === targetId && item.status !== "declined")
    : undefined;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session || !cvReady(cv)) return;
    const note = String(new FormData(event.currentTarget).get("note") || "");
    const result = apply({
      email: session.email,
      name: cv?.fullName || session.email,
      kind,
      targetId,
      targetTitle,
      note,
    });
    setStatus(
      result === "saved"
        ? (ar ? "تم حفظ الطلب مع سيرتك. تقدر تتابع حالته من لوحة العضو." : "The application was saved with your CV. You can follow it from the member desk.")
        : result === "duplicate"
          ? (ar ? "عندك طلب قائم على هذه الفرصة." : "You already have an open application for this opening.")
          : (ar ? "تعذّر حفظ الطلب." : "The application was not saved."),
    );
  }

  return (
    <div>
      <h3>{ar ? "التقديم" : "Apply"}</h3>
      <p className="muted">
        {demo
          ? (ar ? "هذا إعلان تجريبي للمعاينة. الطلب يُحفظ في هذا المتصفح ولا يُرسل لجهة حقيقية." : "This is a sample listing for the preview. The application stays in this browser and is not sent to a real employer.")
          : (ar ? "الطلب يصل لمسؤول الموقع مع السيرة المحفوظة. القبول النهائي يبقى مع الجهة." : "The application reaches the site administrator with the saved CV. Final acceptance stays with the host.")}
      </p>
      {!session && <p><Link href="/login">{ar ? "سجّل الدخول للتقديم." : "Sign in to apply."}</Link></p>}
      {session && cvReadyState && !cvReady(cv) && (
        <p><Link href="/cv">{ar ? "أنشئ سيرتك أو أرفق ملفاً قبل التقديم." : "Build a CV or attach a file before applying."}</Link></p>
      )}
      {session && mine && (
        <p className="note">
          {mine.status === "accepted"
            ? (ar ? "طلبك مقبول في هذه المعاينة." : "Your application is accepted in this preview.")
            : mine.status === "review"
              ? (ar ? "طلبك قيد المتابعة." : "Your application is under review.")
              : (ar ? "طلبك قيد المراجعة." : "Your application is pending review.")}
        </p>
      )}
      {session?.role === "member" && cvReady(cv) && !mine && (
        <form className="form" onSubmit={submit}>
          <p className="muted">{ar ? `السيرة المستخدمة: ${cv?.mode === "file" ? cv.fileName : cv?.fullName}` : `CV in use: ${cv?.mode === "file" ? cv.fileName : cv?.fullName}`}</p>
          <textarea name="note" maxLength={400} placeholder={ar ? "ملاحظة قصيرة" : "Short note"} />
          <button className="btn" type="submit">{ar ? "إرسال الطلب مع السيرة" : "Send the application with the CV"}</button>
        </form>
      )}
      {session?.role === "admin" && <p className="muted">{ar ? "حساب الإدارة يتابع الطلبات من لوحة الإدارة." : "The admin account reviews applications from the admin desk."}</p>}
      {status && <p className="note" role="status">{status}</p>}
      {session && <PrivacyNote />}
    </div>
  );
}
