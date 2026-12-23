"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { unreadCount } from "@/lib/desk-notify";
import { useDesk } from "@/lib/desk-store";
import { usePharmacyDirectory } from "@/lib/use-pharmacy-directory";
import { publishedNews } from "@/lib/publish";
import { useSite } from "@/lib/store";
import { InstallApp } from "@/components/InstallApp";
import { Logo } from "@/components/Logo";
import { say } from "@/lib/ui";
import { showcase, useI18n, useUi } from "@/lib/i18n";
import { showcaseCopy } from "@/lib/showcase-copy";

const menus = [
  { href: "/about", key: "about", items: ["/about", "/structure", "/history", "/impact"] },
  { href: "/activities", key: "activities", items: ["/activities", "/calendar", "/library", "/portals"] },
  { href: "/conference", key: "conference", items: ["/conference", "/certificates"] },
  { href: "/membership", key: "membership", items: ["/membership", "/forms", "/faq"] },
  { href: "/training", key: "training", items: ["/training", "/exchange", "/cv"] },
  { href: "/news", key: "news", items: ["/news"] },
  { href: "/gallery", key: "gallery", items: ["/gallery"] },
  { href: "/partners", key: "partners", items: ["/partners", "/contact"] },
] as const;

const extra = {
  "/structure": { ar: "الهيكل", en: "Structure" },
  "/portals": { ar: "البوابات", en: "Portals" },
  "/calendar": { ar: "التقويم", en: "Calendar" },
  "/library": { ar: "مكتبة المواد", en: "Materials library" },
  "/forms": { ar: "النماذج", en: "Forms" },
  "/exchange": { ar: "التبادل", en: "Exchange" },
  "/contact": { ar: "تواصل", en: "Contact" },
  "/faq": { ar: "أسئلة شائعة", en: "FAQ" },
  "/history": { ar: "الخط الزمني", en: "Timeline" },
  "/impact": { ar: "أثر الاتحاد", en: "Union impact" },
  "/certificates": { ar: "الشهادات", en: "Certificates" },
  "/cv": { ar: "السيرة الذاتية", en: "CV" },
} as const;

export function Header() {
  const path = usePathname();
  const { lang, theme, setLang, setTheme, t } = useI18n();
  const labels = useUi();
  const { session, ready, signOut } = useAuth();
  const { site } = useSite();
  const desk = useDesk();
  const directory = usePharmacyDirectory();
  const copy = { ...showcase[lang], gallery: showcaseCopy[lang].gallery };
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [noticeTick, setNoticeTick] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const notices = typeof window !== "undefined" && noticeTick >= 0 && ready && session?.role === "member" && desk.ready ? unreadCount(session.email, desk.training, desk.voice) : 0;

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
    setSearch(false);
    setNotesOpen(false);
  }, [path]);

  useEffect(() => {
    const sync = () => setNoticeTick((count) => count + 1);
    window.addEventListener("psf-desk-seen", sync);
    return () => window.removeEventListener("psf-desk-seen", sync);
  }, []);

  if (path.startsWith("/admin")) return null;

  const navLabel = lang === "ar" ? "التنقّل الرئيسي" : "Main navigation";
  const memberLinks = ready && session?.role === "member"
    ? [{ href: "/account", label: `${lang === "ar" ? "لوحة العضو" : "Member desk"}${notices ? ` (${notices})` : ""}` }, { href: "/discounts", label: labels.discounts }, { href: "/stores", label: labels.stores }]
    : [];
  const labelFor = (href: string, fallback: string) => extra[href as keyof typeof extra]?.[lang] ?? fallback;
  const needle = query.trim().toLocaleLowerCase(lang);
  const match = (label: string) => !needle || label.toLocaleLowerCase(lang).includes(needle);
  const pageResults = [
    { href: "/", label: copy.home },
    ...menus.flatMap((item) => item.items.map((href) => ({ href, label: labelFor(href, copy[item.key]) }))),
    { href: "/elections", label: copy.qElect },
    { href: "/calendar", label: lang === "ar" ? "التقويم" : "Calendar" },
    { href: "/library", label: lang === "ar" ? "مكتبة المواد" : "Materials library" },
    { href: "/voice", label: lang === "ar" ? "صوت الطالب" : "Student voice" },
    { href: "/verify", label: lang === "ar" ? "تحقق من البطاقة" : "Verify a card" },
    { href: "/certificates", label: lang === "ar" ? "تحقق من الشهادة" : "Verify a certificate" },
    { href: "/cv", label: lang === "ar" ? "السيرة الذاتية" : "CV" },
    { href: "/history", label: lang === "ar" ? "الخط الزمني" : "Timeline" },
    { href: "/impact", label: lang === "ar" ? "أثر الاتحاد" : "Union impact" },
    { href: "/guide", label: lang === "ar" ? "دليل السنة الأولى" : "First-year guide" },
    { href: "/alumni", label: lang === "ar" ? "الخريجون" : "Alumni" },
    { href: "/news/archive", label: lang === "ar" ? "أرشيف الأخبار" : "News archive" },
    ...memberLinks,
  ].filter(({ label }) => match(label));
  const groups = [
    { title: lang === "ar" ? "الصفحات" : "Pages", items: pageResults },
    { title: lang === "ar" ? "الأخبار" : "News", items: needle ? publishedNews(site.news).map((item) => ({ href: `/news/${item.id}`, label: say(lang, item.title) })).filter(({ label }) => match(label)) : [] },
    { title: lang === "ar" ? "الصيدليات" : "Pharmacies", items: needle ? directory.rows.map((item) => ({ href: `/training/${item.id}`, label: item.name[lang] })).filter(({ label }) => match(label)) : [] },
    { title: lang === "ar" ? "التقويم" : "Calendar", items: needle ? desk.events.map((item) => ({ href: `/calendar/${item.id}`, label: item.title[lang] })).filter(({ label }) => match(label)) : [] },
    { title: lang === "ar" ? "المكتبة" : "Library", items: needle ? desk.library.map((item) => ({ href: "/library", label: item.title[lang] })).filter(({ label }) => match(label)) : [] },
  ].filter((group) => group.items.length > 0);
  const resultCount = groups.reduce((count, group) => count + group.items.length, 0);
  const noteItems = session?.role === "member" ? [
    ...desk.training.filter((item) => item.email === session.email && item.status !== "pending").map((item) => ({
      href: "/account",
      label: `${lang === "ar" ? "طلب تدريب" : "Training request"} · ${item.status === "accepted" ? (lang === "ar" ? "مقبول" : "Accepted") : (lang === "ar" ? "غير مقبول" : "Not accepted")}`,
    })),
    ...desk.voice.filter((item) => item.email === session.email && (item.reply || item.status !== "new")).map((item) => ({
      href: "/account",
      label: item.reply || item.subject,
    })),
  ] : [];

  return (
    <header className="mast">
      <div className="util">
        <div className="shell util-row">
          <p>{copy.slogan}</p>
          <div className="util-end">
            <span className="util-social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4" /></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3" /><path d="M11 10l4 2.5-4 2.5z" fill="currentColor" stroke="none" /></svg>
              </a>
            </span>
            <span className="util-split" />
            <Link href="/about">{copy.about}</Link>
            <span className="util-split" />
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
            <button type="button" className={lang === "ar" ? "on" : ""} onClick={() => setLang("ar")}>عربي</button>
            <button type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? t.dark : t.light}
            </button>
            <span className="util-split" />
            <a href="mailto:pharmacy@najah.edu" aria-label="email">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="mast-bar">
        <div className="shell mast-row">
          {ready && session ? (
            <button type="button" className="login-btn" onClick={signOut}>{labels.logout}</button>
          ) : (
            <Link href="/login" className="login-btn">{labels.signIn}</Link>
          )}
          <Link href="/" className="brand-lockup" aria-label={copy.brand}>
            <Logo />
            <span>
              <strong>{copy.brand}</strong>
              <small>{copy.campus}</small>
            </span>
          </Link>
          <button className="icon-btn" type="button" aria-label={copy.search} aria-expanded={search} aria-controls="site-search" onClick={() => { setOpen(false); setNotesOpen(false); setSearch(!search); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="M16 16l4 4" /></svg>
          </button>
          {ready && session?.role === "member" && (
            <button className="icon-btn note-btn" type="button" aria-label={lang === "ar" ? "الإشعارات" : "Notifications"} aria-expanded={notesOpen} aria-controls="site-notes" onClick={() => { setOpen(false); setSearch(false); setNotesOpen(!notesOpen); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
              {notices > 0 && <span>{notices}</span>}
            </button>
          )}
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="compact-navigation" onClick={() => { setSearch(false); setOpen(!open); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            {t.menu}
          </button>
        </div>
        <nav className="shell mast-nav" aria-label={navLabel}>
            <Link href="/" className="home-pill" aria-current={path === "/" ? "page" : undefined}>
              {copy.home}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" /></svg>
            </Link>
            {menus.map((item) => (
              <div className="nav-item" key={item.href}>
                <Link href={item.href} className={item.items.some((href) => href === path) ? "active" : ""} aria-current={path === item.href ? "page" : undefined}>
                  {copy[item.key]}
                  {item.items.length > 1 && <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" /></svg>}
                </Link>
                {item.items.length > 1 && <div className="nav-drop">
                  {item.items.slice(1).map((href) => (
                    <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                      {labelFor(href, copy[item.key])}
                    </Link>
                  ))}
                </div>}
              </div>
            ))}
            {memberLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="member-link" aria-current={path === href ? "page" : undefined}>{label}</Link>
            ))}
        </nav>
        {search && (
          <div id="site-search" className="shell search-panel">
            <input type="search" autoFocus aria-label={copy.search} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={copy.search} />
            <div key={needle || "all"}>
              {groups.map((group) => (
                <section key={group.title}>
                  <strong>{group.title}</strong>
                  {group.items.map(({ href, label }) => (
                    <Link key={`${href}-${label}`} href={href} onClick={() => setSearch(false)}>{label}</Link>
                  ))}
                </section>
              ))}
              {resultCount === 0 && <p className="muted">{lang === "ar" ? "لا توجد نتائج مطابقة." : "No matching results."}</p>}
            </div>
          </div>
        )}
        {notesOpen && (
          <div id="site-notes" className="shell search-panel">
            <strong>{lang === "ar" ? "الإشعارات" : "Notifications"}</strong>
            {noteItems.length === 0 && <p className="muted">{lang === "ar" ? "لا توجد إشعارات جديدة." : "There are no new notifications."}</p>}
            {noteItems.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setNotesOpen(false)}>{item.label}</Link>
            ))}
            <Link href="/account" onClick={() => setNotesOpen(false)}>{lang === "ar" ? "لوحة العضو" : "Member desk"}</Link>
          </div>
        )}
        <nav id="compact-navigation" aria-label={navLabel} className={`shell mobile-nav ${open ? "open" : ""}`}>
          {[
            ["/", copy.home],
            ["/news", copy.news],
            ["/calendar", lang === "ar" ? "الفعاليات" : "Events"],
            ["/library", lang === "ar" ? "المكتبة" : "Library"],
            ["/training", lang === "ar" ? "التدريب والفرص" : "Training and opportunities"],
            ["/cv", lang === "ar" ? "السيرة الذاتية" : "CV"],
            ["/membership", copy.membership],
            ["/guide", lang === "ar" ? "دليل السنة الأولى" : "First-year guide"],
          ].map(([href, label]) => (
            <Link key={href} className={href === "/" ? "mobile-home" : undefined} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          {memberLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <button className="mobile-more" type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen(!moreOpen)}>
            {lang === "ar" ? "المزيد" : "More"}
          </button>
          {moreOpen && (
            <div className="mobile-more-list">
              {[
                ["/about", copy.about],
                ["/structure", extra["/structure"][lang]],
                ["/history", extra["/history"][lang]],
                ["/impact", extra["/impact"][lang]],
                ["/activities", copy.activities],
                ["/conference", copy.conference],
                ["/forms", extra["/forms"][lang]],
                ["/faq", extra["/faq"][lang]],
                ["/exchange", extra["/exchange"][lang]],
                ["/cv", extra["/cv"][lang]],
                ["/certificates", extra["/certificates"][lang]],
                ["/news/archive", lang === "ar" ? "أرشيف الأخبار" : "News archive"],
                ["/alumni", lang === "ar" ? "الخريجون" : "Alumni"],
                ["/gallery", copy.gallery],
                ["/partners", copy.partners],
                ["/elections", lang === "ar" ? "الانتخابات" : "Elections"],
                ["/voice", lang === "ar" ? "صوت الطالب" : "Student voice"],
                ["/verify", lang === "ar" ? "تحقق من البطاقة" : "Verify a card"],
                ["/contact", extra["/contact"][lang]],
                ["/portals", lang === "ar" ? "البوابات" : "Portals"],
              ].map(([href, label]) => (
                <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
              ))}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const path = usePathname();
  const { lang, t } = useI18n();
  const copy = showcase[lang];
  if (path.startsWith("/admin")) return null;
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Logo />
          <div>
            <small>PSF-NNU</small>
            <strong>{copy.brand}</strong>
            <p>{t.footerTitle}</p>
            <p>{t.footerPlace}</p>
          </div>
        </div>
        <nav className="footer-links" aria-label={lang === "ar" ? "روابط التذييل" : "Footer links"}>
          <div>
            <strong>{lang === "ar" ? "الاتحاد" : "Federation"}</strong>
            <Link href="/about">{copy.about}</Link>
            <Link href="/history">{lang === "ar" ? "الخط الزمني" : "Timeline"}</Link>
            <Link href="/impact">{lang === "ar" ? "أثر الاتحاد" : "Union impact"}</Link>
            <Link href="/elections">{t.elections}</Link>
            <Link href="/partners">{t.partners}</Link>
          </div>
          <div>
            <strong>{lang === "ar" ? "للطالب" : "For students"}</strong>
            <Link href="/guide">{lang === "ar" ? "دليل السنة الأولى" : "First-year guide"}</Link>
            <Link href="/calendar">{lang === "ar" ? "مركز الفعاليات" : "Events hub"}</Link>
            <Link href="/library">{lang === "ar" ? "مركز المعرفة" : "Knowledge hub"}</Link>
            <Link href="/alumni">{lang === "ar" ? "الخريجون" : "Alumni"}</Link>
            <Link href="/training">{lang === "ar" ? "التدريب والفرص" : "Training and opportunities"}</Link>
            <Link href="/cv">{lang === "ar" ? "السيرة الذاتية" : "CV"}</Link>
            <Link href="/certificates">{lang === "ar" ? "الشهادات" : "Certificates"}</Link>
            <Link href="/voice">{t.voice}</Link>
            <Link href="/faq">{lang === "ar" ? "أسئلة شائعة" : "FAQ"}</Link>
          </div>
          <div>
            <strong>{lang === "ar" ? "خدمات" : "Services"}</strong>
            <Link href="/gallery">{showcaseCopy[lang].gallery}</Link>
            <Link href="/verify">{lang === "ar" ? "تحقق من البطاقة" : "Verify a card"}</Link>
            <Link href="/contact">{extra["/contact"][lang]}</Link>
            <Link href="/admin">{t.admin}</Link>
          </div>
        </nav>
        <div className="footer-contact">
          <Link href="/contact">{extra["/contact"][lang]}</Link>
          <a href="mailto:pharmacy@najah.edu" dir="ltr">pharmacy@najah.edu</a>
          <InstallApp />
        </div>
      </div>
    </footer>
  );
}
