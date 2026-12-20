"use client";

import { useState } from "react";
import { applyBackup, collectBackup, readBackup } from "@/lib/backup";
import { useI18n } from "@/lib/i18n";

export function BackupDesk() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [status, setStatus] = useState("");

  function download() {
    const file = collectBackup();
    const blob = new Blob([JSON.stringify(file, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `psf-nnu-backup-${file.savedAt.slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus(ar ? "نُزّلت النسخة الاحتياطية." : "The backup was downloaded.");
  }

  function restore(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = readBackup(String(reader.result || ""));
      if (!parsed) {
        setStatus(ar ? "الملف ليس نسخة احتياطية لهذا الموقع." : "This file is not a backup for this site.");
        return;
      }
      const ok = window.confirm(ar
        ? "الاستعادة تستبدل تعديلات هذا المتصفح بالنسخة المحفوظة. هل تريد المتابعة؟"
        : "Restore replaces this browser’s edits with the saved copy. Continue?");
      if (!ok) return;
      applyBackup(parsed);
      window.location.reload();
    };
    reader.readAsText(file);
  }

  return (
    <div className="editor">
      <h1 className="display">{ar ? "نسخة احتياطية" : "Backup"}</h1>
      <p className="muted">
        {ar
          ? "التنزيل يحفظ تعديلات هذا المتصفح في ملف واحد. الاستعادة تعيد المحتوى والطلبات، وتترك جلسة الدخول كما هي."
          : "Download saves this browser’s edits in one file. Restore brings back content and requests, and leaves the sign-in session as it is."}
      </p>
      <p className="hero-actions">
        <button className="btn" type="button" onClick={download}>{ar ? "تنزيل النسخة" : "Download backup"}</button>
      </p>
      <label>
        {ar ? "استعادة من ملف" : "Restore from a file"}
        <input type="file" accept="application/json,.json" onChange={(event) => restore(event.target.files?.[0])} />
      </label>
      {status && <p className="note" role="status">{status}</p>}
    </div>
  );
}
