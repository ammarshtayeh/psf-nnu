"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { jobs, mandateSeed, news, partnersSeed, sessionsSeed, upgradeCommitteeForms, upgradeNewsExamples, upgradeTrainingExamples } from "./content";
import { scrubValue } from "./scrub";
import type { Committee, Job, NewsItem, Partner, Session, SiteData } from "./types";

type Store = {
  site: SiteData;
  ready: boolean;
  setField: (patch: Partial<Pick<SiteData, "tagline" | "lede" | "year" | "heroImage" | "heroTitle" | "heroUni" | "heroLine" | "serveLine" | "membersStat" | "activitiesStat" | "partnersStat" | "confTitle" | "confLine" | "cardTitle" | "cardText" | "noticeOn" | "noticeAr" | "noticeEn" | "noticeHref" | "noticeDraft">>) => void;
  setBoardName: (role: string, name: string) => void;
  saveCommittee: (slug: string, next: Committee) => void;
  setNews: (items: NewsItem[]) => void;
  setJobs: (items: Job[]) => void;
  setPartners: (items: Partner[]) => void;
  setSessions: (items: Session[]) => void;
  startCycle: () => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "psf-site-v2";

export const homeDefaults = {
  heroImage: "/hero-gate.png",
  heroTitle: "اتحاد طلبة الصيدلة",
  heroUni: "جامعة النجاح الوطنية",
  heroLine: "هنا يبدأ الأساس وتتسع الآفاق",
  serveLine: "صيدلة النجاح .. في خدمة مجتمعنا",
  membersStat: "+1500",
  activitiesStat: "+50",
  partnersStat: "+30",
  confTitle: "المؤتمر السنوي لاتحاد طلبة الصيدلة",
  confLine: "علم .. تواصل .. فرص أكبر",
  cardTitle: "بطاقتك الرقمية بين يديك",
  cardText: "أبرز عضويتك واستفد من مزايا الاتحاد.",
  noticeOn: true,
  noticeAr: "تنبيه تجريبي: مواعيد التقويم ومواد المكتبة للعرض، والبرنامج المعتمد يُنشر بعد موافقة الاتحاد.",
  noticeEn: "Sample notice: calendar dates and library items are for preview. The approved program is published after the federation agrees it.",
  noticeHref: "/calendar",
  noticeDraft: false,
};

function seed(): SiteData {
  const base = mandateSeed();
  return {
    tagline: base.tagline,
    lede: "مجتمع الصيدلة والتجميل في جامعة النجاح الوطنية. من هنا الانتساب، اللجان، التدريب، والمؤتمر.",
    year: base.year,
    ...homeDefaults,
    board: base.board,
    committees: base.committees,
    news,
    jobs,
    partners: partnersSeed,
    sessions: sessionsSeed,
    archives: [],
  };
}

export function MandateProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<SiteData>(seed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const { demoFormsVersion, demoJobsVersion, demoNewsVersion, ...saved } = JSON.parse(raw) as Partial<SiteData> & {
          demoFormsVersion?: number;
          demoJobsVersion?: number;
          demoNewsVersion?: number;
        };
        const restored = scrubValue({ ...seed(), ...saved });
        if (restored.heroLine.replace(/\s+/g, "").includes("نحومستقبلصحيأفضل")) restored.heroLine = homeDefaults.heroLine;
        if (demoFormsVersion !== 1) restored.committees = upgradeCommitteeForms(restored.committees);
        if (demoJobsVersion !== 1) restored.jobs = upgradeTrainingExamples(restored.jobs);
        if (demoNewsVersion !== 1) restored.news = upgradeNewsExamples(restored.news);
        setSite(restored);
      } catch {
        /* keep seed */
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const clean = scrubValue(site);
    if (JSON.stringify(clean) !== JSON.stringify(site)) {
      setSite(clean);
      return;
    }
    localStorage.setItem(KEY, JSON.stringify({ ...clean, demoFormsVersion: 1, demoJobsVersion: 1, demoNewsVersion: 1 }));
  }, [site, ready]);

  const api = useMemo<Store>(
    () => ({
      site,
      ready,
      setField: (patch) => setSite((current) => ({ ...current, ...patch })),
      setBoardName: (role, name) =>
        setSite((current) => ({
          ...current,
          board: current.board.map((person) => (person.role === role ? { ...person, name } : person)),
        })),
      saveCommittee: (slug, next) =>
        setSite((current) => ({
          ...current,
          committees: current.committees.map((item) => (item.slug === slug ? next : item)),
        })),
      setNews: (items) => setSite((current) => ({ ...current, news: items })),
      setJobs: (items) => setSite((current) => ({ ...current, jobs: items })),
      setPartners: (items) => setSite((current) => ({ ...current, partners: items })),
      setSessions: (items) => setSite((current) => ({ ...current, sessions: items })),
      startCycle: () =>
        setSite((current) => {
          const fresh = seed();
          const year = String(Number(current.year) + 1);
          return {
            ...fresh,
            year,
            archives: [current.year, ...current.archives],
            tagline: current.tagline,
            lede: current.lede,
            heroImage: current.heroImage,
            heroTitle: current.heroTitle,
            heroUni: current.heroUni,
            heroLine: current.heroLine,
            serveLine: current.serveLine,
            membersStat: current.membersStat,
            activitiesStat: current.activitiesStat,
            partnersStat: current.partnersStat,
            confTitle: current.confTitle,
            confLine: current.confLine,
            cardTitle: current.cardTitle,
            cardText: current.cardText,
            noticeOn: current.noticeOn,
            noticeAr: current.noticeAr,
            noticeEn: current.noticeEn,
            noticeHref: current.noticeHref,
            noticeDraft: current.noticeDraft,
            board: fresh.board,
            committees: fresh.committees.map((item) => ({
              ...item,
              photos: [],
              head: { ...item.head, name: "غير منشور" },
            })),
            news: current.news,
            partners: current.partners,
          };
        }),
    }),
    [site, ready],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useSite() {
  const value = useContext(Ctx);
  if (!value) throw new Error("site store missing");
  return value;
}
