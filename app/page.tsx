"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Qr } from "@/components/Qr";
import { TodayPanel } from "@/components/TodayPanel";
import { ShowcaseStats, ShowcaseTestimonials } from "@/components/ShowcaseHome";
import styles from "@/components/showcase.module.css";
import { showcase, useI18n, useUi } from "@/lib/i18n";
import { scrubText } from "@/lib/scrub";
import { showcaseCopy } from "@/lib/showcase-copy";
import { publishedNews } from "@/lib/publish";
import { homeDefaults, useSite } from "@/lib/store";
import { say } from "@/lib/ui";

const shortcuts = [
  ["/about", "qAbout", "people"],
  ["/news", "qNews", "news"],
  ["/calendar", "qCalendar", "cal"],
  ["/library", "qLibrary", "book"],
  ["/elections", "qElect", "ballot"],
  ["/conference", "qConf", "cal"],
  ["/membership", "qCard", "card"],
  ["/account", "qAccount", "desk"],
  ["/training", "qJobs", "case"],
  ["/partners", "qPartners", "hands"],
] as const;

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === "people" && (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3.2" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </>
      )}
      {name === "news" && (
        <>
          <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
          <path d="M18 14h-8M15 18h-5" />
          <path d="M10 6h8v4h-8z" />
        </>
      )}
      {name === "ballot" && (
        <>
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          <path d="m9 11 3 3L22 4" />
        </>
      )}
      {name === "cal" && (
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </>
      )}
      {name === "card" && (
        <>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <circle cx="8" cy="12" r="2" />
          <path d="M14 10h5M14 14h3.5" />
        </>
      )}
      {name === "case" && (
        <>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20" />
        </>
      )}
      {name === "book" && (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M4 5.5v16" />
        </>
      )}
      {name === "desk" && (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 13h3M8 16h8" />
        </>
      )}
      {name === "hands" && (
        <>
          <path d="M9 12a5 5 0 0 1 7.5-.4l1.8-1.8a3.2 3.2 0 0 1 4.5 4.5L20 17" />
          <path d="M15 12a5 5 0 0 1-7.5.4l-1.8 1.8a3.2 3.2 0 0 1-4.5-4.5L4 7" />
        </>
      )}
    </svg>
  );
}

function Reveal({ children, className, delay = 0, "aria-label": label }: { children: ReactNode; className?: string; delay?: number; "aria-label"?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      className={className}
      aria-label={label}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export default function HomePage() {
  const { lang } = useI18n();
  const t = useUi();
  const { site, ready } = useSite();
  const copy = showcase[lang];
  const campusImage = site.heroImage || "/hero-gate.png";
  const quickLinks = lang === "ar" ? "دليل الاتحاد" : "Explore the federation";
  const text = (stored: string, seed: string, english: string) =>
    lang === "en" && scrubText(stored) === scrubText(seed) ? english : stored;
  const news = publishedNews(site.news).slice(0, 4);
  const lead = news[0];
  const rest = news.slice(1);

  return (
    <main className="home">
      <section className="campus">
        <img className="campus-photo" src={campusImage} alt="" fetchPriority="high" />
        <div className="campus-shade" />
        <svg className="campus-glyph" viewBox="0 0 120 160" aria-hidden="true">
          <path d="M34 52h52c0 26-11 40-26 40S34 78 34 52z" />
          <path d="M60 92v26M44 122h32" />
          <path d="M86 34c12 10 14 22 6 32-9 6-18-2-20-12" />
        </svg>
        <div className="frame campus-copy">
          <p className="campus-kicker">PSF-NNU</p>
          <h1>{text(site.heroTitle, homeDefaults.heroTitle, copy.heroTitle)}</h1>
          <p className="campus-university">{text(site.heroUni, homeDefaults.heroUni, copy.heroUni)}</p>
          <p className="campus-line">{text(site.heroLine, homeDefaults.heroLine, copy.heroLine)}</p>
          <div className="hero-actions">
            <Link className="gold-btn" href="/membership">{copy.join}</Link>
            <Link className="line-btn" href="/about">{copy.know}</Link>
          </div>
        </div>
        <svg className={`campus-wave ${styles.heroWave}`} viewBox="0 0 1440 80" width="100%" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 36C180 8 280 58 480 42s280-40 460-16 280 48 500 18v36H0Z" />
        </svg>
      </section>

      <ShowcaseStats
        members={site.membersStat}
        events={site.activitiesStat}
        intro={text(site.serveLine, homeDefaults.serveLine, copy.serve)}
        siteReady={ready}
      />

      <TodayPanel />

      <Reveal className="rail" aria-label={quickLinks} delay={0.05}>
        <h2 className="frame rail-heading">{quickLinks}</h2>
        <div className="frame rail-row">
          {shortcuts.map(([href, key, icon], index) => (
            <Link className="rail-link" href={href} key={href}>
              <em>{String(index + 1).padStart(2, "0")}</em>
              <span className="shortcut-icon"><Icon name={icon} /></span>
              <span>{copy[key]}</span>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal className="board-band" delay={0.08}>
        <div className="frame">
          <header className="journal-head">
            <div>
              <p className="eyebrow">{lang === "ar" ? "الهيئة" : "Leadership"}</p>
              <h2>{lang === "ar" ? "قيادة الدورة" : "This term"}</h2>
            </div>
            <Link href="/structure">{lang === "ar" ? "الهيكل" : "Structure"}</Link>
          </header>
          <ol>
            {site.board.map((person) => (
              <li key={person.role}>
                <strong>{say(lang, person.role)}</strong>
                <span>{say(lang, person.name)}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal className="member-band" delay={0.1}>
        <div className="frame member-grid">
          <div className="pass-copy">
            <p className="eyebrow">{copy.membership}</p>
            <h2>{text(site.cardTitle, homeDefaults.cardTitle, copy.cardTitle)}</h2>
            <p>{text(site.cardText, homeDefaults.cardText, copy.cardText)}</p>
            <Link className="gold-btn" href="/membership">{copy.start}</Link>
          </div>
          <div className="phone-stage">
            <div className="phone">
              <div className="phone-screen">
                <Logo />
                <strong>{copy.brand}</strong>
                <small>{copy.cardName}</small>
                <Qr value="PSF-NNU-CARD" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="premiere" delay={0.08}>
        <img src="/hero-conference.jpg" alt="" loading="lazy" decoding="async" />
        <div className="premiere-shade" />
        <div className="frame premiere-copy">
          <p>{copy.annual}</p>
          <h2>{text(site.confTitle, homeDefaults.confTitle, copy.confTitle)}</h2>
          <span>{text(site.confLine, homeDefaults.confLine, copy.confLine)}</span>
          <Link href="/conference">{copy.register}</Link>
        </div>
        <ul className="frame premiere-points">
          <li><Icon name="cal" />{copy.schedule}</li>
          <li><Icon name="people" />{copy.speakers}</li>
          <li><Icon name="case" />{copy.exhibition}</li>
          <li><Icon name="card" />{copy.certificates}</li>
        </ul>
      </Reveal>

      <Reveal className="journal" delay={0.08}>
        <div className="frame">
          <header className="journal-head">
            <div>
              <p className="eyebrow">{copy.news}</p>
              <h2>{copy.latest}</h2>
            </div>
            <Link href="/news">{copy.viewAll}</Link>
          </header>
          {lead ? (
            <div className={`journal-layout${rest.length ? "" : " journal-single"}`}>
              <Link className="feature" href={`/news/${lead.id}`}>
                <img src={campusImage} alt="" loading="lazy" decoding="async" />
                <span>
                  <small>{say(lang, lead.tag)} · {say(lang, lead.date)}</small>
                  <strong>{say(lang, lead.title)}</strong>
                </span>
              </Link>
              {rest.length > 0 && (
                <div className="journal-list">
                  {rest.map((item) => (
                    <Link href={`/news/${item.id}`} key={item.id}>
                      <span>
                        <small>{say(lang, item.tag)} · {say(lang, item.date)}</small>
                        <strong>{say(lang, item.title)}</strong>
                      </span>
                      <span aria-hidden="true" className="inline-arrow">{lang === "ar" ? "←" : "→"}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : <p className="note">{t.noNews}</p>}
        </div>
      </Reveal>

      <Reveal className="partners" delay={0.08}>
        <div className="frame">
          <header className="journal-head">
            <div>
              <p className="eyebrow">{copy.partners}</p>
              <h2>{copy.ourPartners}</h2>
            </div>
            {site.partnersStat.trim() && (
              <p className={styles.partnerMetric}>
                <strong dir="ltr">{site.partnersStat}</strong> {showcaseCopy[lang].partners}
              </p>
            )}
          </header>
          <div className="partner-board">
            {site.partners.map((item) => (
              <article key={item.id}>
                <small>{say(lang, item.tier)}</small>
                <strong>{say(lang, item.name)}</strong>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <ShowcaseTestimonials />
    </main>
  );
}
