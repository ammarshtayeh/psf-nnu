"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { initialStoreStat } from "@/lib/showcase";
import { showcaseCopy } from "@/lib/showcase-copy";
import { counterFrames } from "@/lib/showcase-counter";
import { useShowcase } from "@/lib/showcase-store";
import styles from "./showcase.module.css";

function Counter({ value, label, active }: {
  value: string;
  label: string;
  active: boolean;
}) {
  const frames = useMemo(() => counterFrames(value), [value]);
  const [animated, setAnimated] = useState<{ value: string; display: string } | null>(null);

  useEffect(() => {
    if (!active || !frames) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function run() {
      cancelAnimationFrame(frame);
      if (preference.matches) {
        setAnimated(null);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / 1100));
        setAnimated(progress < 1 ? { value, display: frames!(progress) } : null);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      setAnimated({ value, display: frames!(0) });
      frame = requestAnimationFrame(tick);
    }
    run();
    preference.addEventListener("change", run);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", run);
    };
  }, [active, frames, value]);

  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <strong dir="ltr" aria-hidden="true">{active && animated?.value === value ? animated.display : value}</strong>
        <span className={styles.visuallyHidden} dir="ltr">{value}</span>
      </dd>
    </div>
  );
}

export function ShowcaseStats({ members, events, intro, siteReady }: {
  members: string;
  events: string;
  intro: string;
  siteReady: boolean;
}) {
  const { lang } = useI18n();
  const copy = showcaseCopy[lang];
  const { data, ready } = useShowcase();
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!section.current || !ready || !siteReady || visible) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [ready, siteReady, visible]);

  const values = [
    { value: members, label: copy.members },
    { value: data.storeStat ?? initialStoreStat, label: copy.stores },
    { value: events, label: copy.events },
  ].filter(({ value }) => value.trim());

  return (
    <section className={styles.stats} ref={section} aria-labelledby="homepage-stats-title">
      <div className={`frame ${styles.statsInner}`}>
        <header>
          <h2 id="homepage-stats-title">{copy.numbers}</h2>
          {intro && <p>{intro}</p>}
          {values.length > 0 && <small className={styles.sampleNumbers}>{copy.sampleNumbers}</small>}
        </header>
        {values.length > 0 && (
          <dl className={styles.statsValues}>
            {values.map((metric) => <Counter key={metric.label} {...metric} active={visible} />)}
          </dl>
        )}
      </div>
    </section>
  );
}

export function ShowcaseTestimonials() {
  const { lang } = useI18n();
  const copy = showcaseCopy[lang];
  const { data, ready } = useShowcase();

  if (!ready || !data.testimonials.length) return null;

  return (
    <section className={styles.testimonials} aria-labelledby="home-testimonials-title">
      <div className="frame">
        <header className="journal-head">
          <div>
            <p className="eyebrow">{copy.fictional}</p>
            <h2 id="home-testimonials-title">{copy.testimonials}</h2>
          </div>
        </header>
        <p className={styles.testimonialIntro}>{copy.testimonialIntro}</p>
        <div className={styles.testimonialGrid}>
          {data.testimonials.map((item) => (
            <figure className={styles.testimonial} key={item.id}>
              <span className={styles.badge}>{copy.fictional} · {copy[item.audience]}</span>
              <blockquote>{item.quote[lang]}</blockquote>
              <figcaption>{item.attribution[lang]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
