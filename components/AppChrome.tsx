"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

type PromptEvent = Event & { prompt: () => Promise<void> };

const installKey = "psf-install-later";

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
}

export function AppLaunch() {
  const [splash, setSplash] = useState(false);

  useEffect(() => {
    const standalone = isStandalone();
    document.documentElement.dataset.app = standalone ? "standalone" : "browser";
    if (!standalone || sessionStorage.getItem("psf-splash") === "1") return;
    setSplash(true);
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("psf-splash", "1");
      setSplash(false);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, []);

  if (!splash) return null;
  return (
    <div className="app-splash" role="status" aria-live="polite">
      <Logo />
      <strong>اتحاد طلاب الصيدلة</strong>
      <span>جامعة النجاح الوطنية</span>
    </div>
  );
}

export function AppChrome() {
  const path = usePathname();
  const { lang } = useI18n();
  const { session, ready } = useAuth();
  const ar = lang === "ar";
  const [standalone, setStandalone] = useState(false);
  const [prompt, setPrompt] = useState<PromptEvent | null>(null);
  const [sheet, setSheet] = useState(false);
  const [ios, setIos] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const app = isStandalone();
    setStandalone(app);
    document.documentElement.dataset.app = app ? "standalone" : "browser";
    if (app || path.startsWith("/admin") || localStorage.getItem(installKey) === "1") return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as PromptEvent);
      setSheet(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const apple = /iphone|ipad|ipod/i.test(navigator.userAgent);
    setIos(apple);
    const phone = window.matchMedia("(max-width: 760px)").matches;
    const timer = window.setTimeout(() => {
      if (apple || phone) setSheet(true);
    }, 1600);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.clearTimeout(timer);
    };
  }, [path]);

  async function install() {
    if (!prompt) {
      setHint(true);
      return;
    }
    await prompt.prompt();
    setPrompt(null);
    setSheet(false);
  }

  function later() {
    localStorage.setItem(installKey, "1");
    setSheet(false);
  }

  const accountHref = ready && session ? (session.role === "admin" ? "/admin" : "/account") : "/login";
  const tabs = [
    ["/", ar ? "الرئيسية" : "Home", "home"],
    ["/news", ar ? "الأخبار" : "News", "news"],
    ["/calendar", ar ? "الفعاليات" : "Events", "cal"],
    ["/training", ar ? "التدريب" : "Training", "case"],
    [accountHref, ar ? "حسابي" : "Account", "card"],
  ] as const;

  return (
    <>
      {standalone && !path.startsWith("/admin") && (
        <nav className="app-tabbar no-print" aria-label={ar ? "تنقل التطبيق" : "App navigation"}>
          {tabs.map(([href, label, icon]) => {
            const active = href === "/"
              ? path === "/"
              : href === accountHref
                ? path === "/login" || path === "/account" || path.startsWith("/account/")
                : path === href || path.startsWith(`${href}/`);
            return (
              <Link key={label} href={href} aria-current={active ? "page" : undefined}>
                <span className="app-tab-icon"><TabIcon name={icon} /></span>
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      )}
      {sheet && !standalone && !path.startsWith("/admin") && (
        <div className="install-layer no-print">
          <button className="install-backdrop" type="button" aria-label={ar ? "إغلاق" : "Close"} onClick={later} />
          <div className="install-sheet" role="dialog" aria-modal="true" aria-labelledby="install-title">
            <span className="install-handle" aria-hidden="true" />
            <div className="install-sheet-head">
              <img src="/icons/icon-192.png" alt="" />
              <div>
                <strong id="install-title">{ar ? "تطبيق اتحاد الصيدلة" : "Pharmacy federation app"}</strong>
                <p>{ar ? "PSF-NNU · جامعة النجاح الوطنية" : "PSF-NNU · An-Najah National University"}</p>
              </div>
            </div>
            {ios || hint ? (
              <ol className="install-steps">
                <li>{ios ? (ar ? "اضغط زر المشاركة في Safari." : "Tap the Share button in Safari.") : (ar ? "افتح قائمة المتصفح." : "Open the browser menu.")}</li>
                <li>{ios ? (ar ? "اختر إضافة إلى الشاشة الرئيسية." : "Choose Add to Home Screen.") : (ar ? "اختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية." : "Choose Install app or Add to Home Screen.")}</li>
                <li>{ar ? "افتح الأيقونة من الشاشة الرئيسية." : "Open the icon from the home screen."}</li>
              </ol>
            ) : (
              <p className="install-copy">{ar ? "يثبّت على الشاشة الرئيسية ويفتح كتطبيق، من غير شريط المتصفح." : "It installs on the home screen and opens as an app, without the browser bar."}</p>
            )}
            <div className="install-sheet-actions">
              {!ios && <button className="btn" type="button" onClick={install}>{ar ? "تثبيت التطبيق" : "Install the app"}</button>}
              <button className="btn gold" type="button" onClick={later}>{ar ? "لاحقاً" : "Later"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function TabIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === "home" && <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />}
      {name === "news" && <><path d="M5 5h14v14H5z" /><path d="M8 9h8M8 12h8M8 15h5" /></>}
      {name === "cal" && <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></>}
      {name === "case" && <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 12h18" /></>}
      {name === "card" && <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="12" r="2" /><path d="M14 10h4M14 14h3" /></>}
    </svg>
  );
}
