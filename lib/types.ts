export type Photo = {
  id: string;
  title: string;
  caption: string;
  tone: number;
};

export type FormItem = {
  id: string;
  title: string;
  detail: string;
};

export type Person = {
  role: string;
  name: string;
};

export type Committee = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  about: string;
  head: Person;
  photos: Photo[];
  forms: FormItem[];
};

export type Mandate = {
  id: string;
  label: string;
  year: string;
  tagline: string;
  board: Person[];
  committees: Committee[];
};

export type Job = {
  id: string;
  title: string;
  kind: string;
  city: string;
  seats: string;
  org: string;
  detail: string;
};

export type NewsItem = {
  id: string;
  title: string;
  date: string;
  tag: string;
  body: string;
  status?: "draft" | "published";
};

export type Partner = {
  id: string;
  name: string;
  tier: string;
  note: string;
};

export type Session = {
  id: string;
  title: string;
  kind: string;
  track: string;
  place: string;
};

export type SiteData = {
  tagline: string;
  lede: string;
  year: string;
  heroImage: string;
  heroTitle: string;
  heroUni: string;
  heroLine: string;
  serveLine: string;
  membersStat: string;
  activitiesStat: string;
  partnersStat: string;
  confTitle: string;
  confLine: string;
  cardTitle: string;
  cardText: string;
  noticeOn: boolean;
  noticeAr: string;
  noticeEn: string;
  noticeHref: string;
  noticeDraft: boolean;
  board: Person[];
  committees: Committee[];
  news: NewsItem[];
  jobs: Job[];
  partners: Partner[];
  sessions: Session[];
  archives: string[];
};
