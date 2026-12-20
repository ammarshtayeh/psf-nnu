"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

type PromptEvent = Event & { prompt: () => Promise<void> };

export function InstallApp() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const [prompt, setPrompt] = useState<PromptEvent | null>(null);
  const [hint, setHint] = useState(false);
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    setStandalone(window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as PromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (standalone) return null;

  async function install() {
    if (!prompt) {
      setHint(true);
      return;
    }
    await prompt.prompt();
    setPrompt(null);
  }

  return (
    <div className="install-app no-print">
      <button className="btn" type="button" onClick={install}>{ar ? "ثبّت التطبيق" : "Install the app"}</button>
      {hint && <p className="muted">{ar ? "من قائمة المتصفح اختر إضافة إلى الشاشة الرئيسية." : "From the browser menu, choose Add to Home Screen."}</p>}
    </div>
  );
}
