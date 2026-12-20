"use client";

import { useEffect, useState } from "react";
import { pageUrl, whatsappHref } from "@/lib/share";
import { useI18n } from "@/lib/i18n";

export function ShareActions({ text, path, onCalendar }: { text: string; path?: string; onCalendar?: () => void }) {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [message, setMessage] = useState(text);
  useEffect(() => {
    setMessage(path ? `${text} ${pageUrl(path)}` : text);
  }, [path, text]);
  return (
    <p className="share-actions no-print">
      {onCalendar && (
        <button className="btn" type="button" onClick={onCalendar}>{ar ? "أضف للتقويم" : "Add to calendar"}</button>
      )}
      <a className="btn gold" href={whatsappHref(message)} target="_blank" rel="noreferrer noopener">{ar ? "شارك على واتساب" : "Share on WhatsApp"}</a>
    </p>
  );
}
