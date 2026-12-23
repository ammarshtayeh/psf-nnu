"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BackupDesk } from "@/components/BackupDesk";
import { CampusAdmin } from "@/components/CampusAdmin";
import { InboxDesk } from "@/components/InboxDesk";
import { Logo } from "@/components/Logo";
import { CalendarDesk, ContactDesk, LibraryDesk, TrainingDesk, VoiceDesk } from "@/components/DeskAdmin";
import PharmacyDirectoryEditor from "@/components/PharmacyDirectoryEditor";
import { PharmacyIntakeDesk } from "@/components/PharmacyIntakeDesk";
import { ShowcaseEditor } from "@/components/ShowcaseAdmin";
import styles from "@/components/showcase-admin.module.css";
import { useAuth } from "@/lib/auth";
import type { Committee } from "@/lib/types";
import { useI18n, useUi } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { showcaseCopy } from "@/lib/showcase-copy";
import { useSite } from "@/lib/store";
import { say } from "@/lib/ui";

const tabIds = ["inbox", "home", "showcase", "members", "trainingApps", "pharmacyIntake", "voice", "contact", "calendar", "library", "campus", "board", "committees", "news", "jobs", "partners", "conference", "finance", "roles", "backup", "cycle"] as const;

type Tab = (typeof tabIds)[number];

export default function AdminPage() {
  const { session, ready, signOut } = useAuth();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!ready || leaving || session?.role === "admin") return;
    router.replace(session ? "/discounts" : "/login");
  }, [ready, leaving, session, router]);

  if (!ready || leaving || session?.role !== "admin") return null;

  return <AdminDesk onSignOut={() => {
    setLeaving(true);
    signOut();
    router.push("/");
  }} />;
}

function AdminDesk({ onSignOut }: { onSignOut: () => void }) {
  const [tab, setTab] = useState<Tab>("inbox");
  const { site } = useSite();
  const { lang } = useI18n();
  const t = useUi();
  const labels: Record<Tab, string> = {
    inbox: lang === "ar" ? "صندوق الوارد" : "Inbox",
    home: t.tabHome,
    showcase: showcaseCopy[lang].adminTab,
    members: t.tabMembers,
    trainingApps: lang === "ar" ? "متابعة الطلبات" : "Application tracking",
    pharmacyIntake: lang === "ar" ? "طلبات الصيدليات" : "Pharmacy requests",
    voice: lang === "ar" ? "صوت الطالب" : "Student voice",
    contact: lang === "ar" ? "التواصل" : "Contact",
    calendar: lang === "ar" ? "التقويم" : "Calendar",
    library: lang === "ar" ? "المكتبة" : "Library",
    campus: lang === "ar" ? "منصة الطالب" : "Student platform",
    board: t.tabBoard,
    committees: t.tabCommittees,
    news: t.tabNews,
    jobs: t.tabJobs,
    partners: t.tabPartners,
    conference: t.tabConference,
    finance: t.tabFinance,
    roles: t.tabRoles,
    backup: lang === "ar" ? "نسخة احتياطية" : "Backup",
    cycle: t.tabCycle,
  };
  return (
    <div className="admin">
      <aside className="admin-side">
        <Logo alt={t.logoAlt} />
        <p>{t.desk} · {site.year}</p>
        <button type="button" onClick={onSignOut}>{t.logout}</button>
        <nav>
          {tabIds.map((id) => (
            <button key={id} className={tab === id ? "on" : ""} aria-pressed={tab === id} type="button" onClick={() => setTab(id)}>
              {labels[id]}
            </button>
          ))}
        </nav>
      </aside>
      <section className="admin-main">
        {tab === "inbox" && <InboxDesk onOpen={(next) => setTab(next)} />}
        {tab === "home" && (
          <div className={styles.stack}>
            <HomeEditor />
          </div>
        )}
        {tab === "showcase" && <ShowcaseEditor />}
        {tab === "members" && <MembersDesk />}
        {tab === "trainingApps" && <TrainingDesk />}
        {tab === "pharmacyIntake" && <PharmacyIntakeDesk />}
        {tab === "voice" && <VoiceDesk />}
        {tab === "contact" && <ContactDesk />}
        {tab === "calendar" && <CalendarDesk />}
        {tab === "library" && <LibraryDesk />}
        {tab === "campus" && <CampusAdmin />}
        {tab === "board" && <BoardEditor />}
        {tab === "committees" && <CommitteeEditor />}
        {tab === "news" && <NewsEditor />}
        {tab === "jobs" && (
          <div className={styles.stack}>
            <JobsEditor />
            <PharmacyDirectoryEditor />
          </div>
        )}
        {tab === "partners" && <PartnersEditor />}
        {tab === "conference" && <ConferenceEditor />}
        {tab === "finance" && <FinanceDesk />}
        {tab === "roles" && <RolesDesk />}
        {tab === "backup" && <BackupDesk />}
        {tab === "cycle" && <CycleEditor />}
      </section>
    </div>
  );
}

function HomeEditor() {
  const { site, setField } = useSite();
  const { lang } = useI18n();
  const t = useUi();
  function onImage(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setField({ heroImage: String(reader.result || "") });
    reader.readAsDataURL(file);
  }
  return (
    <div className="editor">
      <h1 className="display">{t.tabHome}</h1>
      <p className="muted">{t.homeHint}</p>
      <label>
        {t.cover}
        <input type="file" accept="image/*" onChange={(e) => onImage(e.target.files?.[0])} />
      </label>
      {site.heroImage && <img src={site.heroImage} alt="" style={{ width: 220, borderRadius: 12 }} />}
      <button className="btn" type="button" onClick={() => setField({ heroImage: "/hero-gate.png" })}>{t.restoreGate}</button>
      <label>
        {t.fieldTitle}
        <input value={site.heroTitle} onChange={(e) => setField({ heroTitle: e.target.value })} />
      </label>
      <label>
        {t.fieldLine2}
        <input value={site.heroUni} onChange={(e) => setField({ heroUni: e.target.value })} />
      </label>
      <label>
        {t.fieldLine}
        <input value={site.heroLine} onChange={(e) => setField({ heroLine: e.target.value, tagline: e.target.value })} />
      </label>
      <label>
        {t.fieldCardTitle}
        <input value={site.cardTitle} onChange={(e) => setField({ cardTitle: e.target.value })} />
      </label>
      <label>
        {t.fieldCardText}
        <textarea value={site.cardText} onChange={(e) => setField({ cardText: e.target.value })} />
      </label>
      <label>
        {t.fieldConfTitle}
        <input value={site.confTitle} onChange={(e) => setField({ confTitle: e.target.value })} />
      </label>
      <label>
        {t.fieldConfLine}
        <input value={site.confLine} onChange={(e) => setField({ confLine: e.target.value })} />
      </label>
      <label>
        {t.fieldYear}
        <input value={site.year} onChange={(e) => setField({ year: e.target.value })} />
      </label>
      <p className="muted">{site.noticeDraft ? (lang === "ar" ? "الإعلان محفوظ كمسودة وغير ظاهر للعامة." : "The announcement is saved as a draft and hidden from the public.") : site.noticeOn ? (lang === "ar" ? "الإعلان منشور." : "The announcement is published.") : (lang === "ar" ? "الإعلان مخفي." : "The announcement is hidden.")}</p>
      <p className="hero-actions">
        <button className="btn" type="button" onClick={() => setField({ noticeDraft: true, noticeOn: false })}>{lang === "ar" ? "حفظ كمسودة" : "Save as draft"}</button>
        <button className="btn gold" type="button" onClick={() => setField({ noticeDraft: false, noticeOn: true })}>{lang === "ar" ? "نشر الإعلان" : "Publish announcement"}</button>
        <button className="btn" type="button" onClick={() => setField({ noticeOn: false })}>{lang === "ar" ? "إخفاء" : "Hide"}</button>
      </p>
      <label>
        {lang === "ar" ? "نص الإعلان بالعربية" : "Announcement in Arabic"}
        <textarea value={site.noticeAr} onChange={(e) => setField({ noticeAr: e.target.value })} />
      </label>
      <label>
        {lang === "ar" ? "نص الإعلان بالإنجليزية" : "Announcement in English"}
        <textarea value={site.noticeEn} onChange={(e) => setField({ noticeEn: e.target.value })} />
      </label>
      <label>
        {lang === "ar" ? "رابط التفاصيل" : "Details link"}
        <input value={site.noticeHref} onChange={(e) => setField({ noticeHref: e.target.value })} placeholder="/calendar" />
      </label>
    </div>
  );
}

function MembersDesk() {
  const { members, approve } = useOps();
  const t = useUi();
  return (
    <div className="editor">
      <h1 className="display">{t.tabMembers}</h1>
      <p className="muted">{t.membersHint}</p>
      {members.length === 0 && <p className="note">{t.noApplications}</p>}
      {members.map((row) => (
        <article key={row.id} className="editor-card">
          <strong>{row.name}</strong>
          <p className="muted">{row.email} · {row.track} · {row.year}</p>
          <p>{row.status === "active" ? t.active : t.pending}{row.renewed ? ` · ${t.renewReq}` : ""}</p>
          {row.status === "pending" && (
            <button className="btn" type="button" onClick={() => approve(row.id)}>{t.approveCard}</button>
          )}
        </article>
      ))}
    </div>
  );
}

function FinanceDesk() {
  const { ledger, addLine, removeLine } = useOps();
  const { lang } = useI18n();
  const t = useUi();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    addLine({
      label: String(data.get("label") || ""),
      amount: String(data.get("amount") || ""),
      scope: String(data.get("scope") || (lang === "ar" ? "عام" : "General")),
    });
    event.currentTarget.reset();
  }
  return (
    <div className="editor">
      <h1 className="display">{t.tabFinance}</h1>
      <p className="note">{t.financeHint}</p>
      <form className="form" onSubmit={submit}>
        <input name="label" required placeholder={t.lineItem} />
        <input name="amount" required placeholder={t.amount} />
        <select name="scope" defaultValue={lang === "ar" ? "عام" : "General"}>
          <option>{say(lang, "عام")}</option>
          <option>{say(lang, "المؤتمر")}</option>
          <option>{say(lang, "نشاط")}</option>
        </select>
        <button className="btn" type="submit">{t.add}</button>
      </form>
      {ledger.map((row) => (
        <article key={row.id} className="editor-card">
          <strong>{row.label}</strong>
          <p className="muted">{row.amount} · {row.scope}</p>
          <button className="btn danger" type="button" onClick={() => removeLine(row.id)}>{t.remove}</button>
        </article>
      ))}
    </div>
  );
}

function RolesDesk() {
  const { lang } = useI18n();
  const t = useUi();
  const lines = [
    [t.mediaRole, t.mediaPub, t.noWord, t.noWord],
    [say(lang, "الأمين العام"), t.noWord, t.secMembers, t.noWord],
    [say(lang, "أمين الصندوق"), t.noWord, t.noWord, t.treasMoney],
    [say(lang, "الرئيس"), t.view, t.view, t.presMoney],
  ];
  return (
    <div className="editor">
      <h1 className="display">{t.tabRoles}</h1>
      <p className="muted">{t.rolesHint}</p>
      <table>
        <thead>
          <tr><th>{t.role}</th><th>{t.publish}</th><th>{t.membersCol}</th><th>{t.money}</th></tr>
        </thead>
        <tbody>
          {lines.map((row) => (
            <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BoardEditor() {
  const { site, setBoardName } = useSite();
  const { lang } = useI18n();
  const t = useUi();
  return (
    <div className="editor">
      <h1 className="display">{t.tabBoard}</h1>
      <p className="muted">{t.boardHint}</p>
      {site.board.map((person) => (
        <label key={person.role} className="editor-card">
          {say(lang, person.role)}
          <input value={person.name} onChange={(e) => setBoardName(person.role, e.target.value)} />
        </label>
      ))}
    </div>
  );
}

function CommitteeEditor() {
  const { site, saveCommittee } = useSite();
  const { lang } = useI18n();
  const t = useUi();
  const [slug, setSlug] = useState(site.committees[0]?.slug ?? "");
  const current = site.committees.find((item) => item.slug === slug) ?? site.committees[0];
  if (!current) return null;

  function update(next: Committee) {
    saveCommittee(next.slug, next);
  }

  return (
    <div className="editor">
      <h1 className="display">{t.tabCommittees}</h1>
      <select value={current.slug} onChange={(e) => setSlug(e.target.value)}>
        {site.committees.map((item) => (
          <option key={item.slug} value={item.slug}>{say(lang, item.name)}</option>
        ))}
      </select>
      <label>
        {t.aboutCommittee}
        <textarea value={current.about} onChange={(e) => update({ ...current, about: e.target.value })} />
      </label>
      <label>
        {t.headName}
        <input value={current.head.name} onChange={(e) => update({ ...current, head: { ...current.head, name: e.target.value } })} />
      </label>
      <h2>{t.photos}</h2>
      {current.photos.map((photo) => (
        <div key={photo.id} className="editor-card">
          <input
            value={photo.title}
            onChange={(e) =>
              update({
                ...current,
                photos: current.photos.map((item) => (item.id === photo.id ? { ...item, title: e.target.value } : item)),
              })
            }
          />
          <button
            className="btn danger"
            type="button"
            onClick={() => update({ ...current, photos: current.photos.filter((item) => item.id !== photo.id) })}
          >
            {t.deletePhoto}
          </button>
        </div>
      ))}
      <button
        className="btn gold"
        type="button"
        onClick={() =>
          update({
            ...current,
            photos: [...current.photos, { id: `${current.slug}-${Date.now()}`, title: "صورة جديدة", caption: site.year, tone: current.photos.length % 4 }],
          })
        }
      >
        {t.addPhoto}
      </button>
      <h2>{t.formsHead}</h2>
      {current.forms.map((form) => (
        <div key={form.id} className="editor-card">
          <input
            value={form.title}
            onChange={(e) =>
              update({
                ...current,
                forms: current.forms.map((item) => (item.id === form.id ? { ...item, title: e.target.value } : item)),
              })
            }
          />
          <textarea
            value={form.detail}
            onChange={(e) =>
              update({
                ...current,
                forms: current.forms.map((item) => (item.id === form.id ? { ...item, detail: e.target.value } : item)),
              })
            }
          />
        </div>
      ))}
    </div>
  );
}

function NewsEditor() {
  const { site, setNews } = useSite();
  const { lang } = useI18n();
  const t = useUi();
  const [title, date, tag, body] = t.newsFields.split(",");
  const update = (id: string, patch: Partial<(typeof site.news)[number]>) =>
    setNews(site.news.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  return (
    <div className="editor">
      <div className="inline">
        <h1 className="display">{t.tabNews}</h1>
        <button className="btn" type="button" onClick={() => setNews([{ id: `n-${Date.now()}`, title: "خبر جديد", date: "اليوم", tag: "الاتحاد", body: "", status: "draft" }, ...site.news])}>{t.add}</button>
      </div>
      {site.news.map((item) => (
        <article key={item.id} className="editor-card">
          <label>{title}<input value={item.title} onChange={(e) => update(item.id, { title: e.target.value })} /></label>
          <label>{date}<input value={item.date} onChange={(e) => update(item.id, { date: e.target.value })} /></label>
          <label>{tag}<input value={item.tag} onChange={(e) => update(item.id, { tag: e.target.value })} /></label>
          <label>{body}<textarea value={item.body} onChange={(e) => update(item.id, { body: e.target.value })} /></label>
          <p className="muted">{item.status === "draft" ? (lang === "ar" ? "مسودة، غير ظاهرة للعامة." : "Draft, hidden from the public.") : (lang === "ar" ? "منشور." : "Published.")}</p>
          <p className="hero-actions">
            <button className="btn" type="button" onClick={() => update(item.id, { status: "draft" })}>{lang === "ar" ? "حفظ كمسودة" : "Save as draft"}</button>
            <button className="btn gold" type="button" onClick={() => update(item.id, { status: "published" })}>{lang === "ar" ? "نشر" : "Publish"}</button>
            <button className="btn danger" type="button" onClick={() => setNews(site.news.filter((row) => row.id !== item.id))}>{t.remove}</button>
          </p>
        </article>
      ))}
    </div>
  );
}

function JobsEditor() {
  const { site, setJobs } = useSite();
  const t = useUi();
  const [title, kind, city, seats, org, detail] = t.jobFields.split(",");
  return (
    <ListEditor
      title={t.tabJobs}
      items={site.jobs}
      onChange={setJobs}
      blank={() => ({ id: `j-${Date.now()}`, title: "فرصة جديدة", kind: "تدريب", city: "نابلس", seats: "مقعد", org: "جهة معتمدة", detail: "" })}
      fields={[
        ["title", title],
        ["kind", kind],
        ["city", city],
        ["seats", seats],
        ["org", org],
        ["detail", detail],
      ]}
    />
  );
}

function PartnersEditor() {
  const { site, setPartners } = useSite();
  const t = useUi();
  const [name, tier, note] = t.partnerFields.split(",");
  return (
    <ListEditor
      title={t.tabPartners}
      items={site.partners}
      onChange={setPartners}
      blank={() => ({ id: `p-${Date.now()}`, name: "شريك جديد", tier: "مشاركة", note: "" })}
      fields={[
        ["name", name],
        ["tier", tier],
        ["note", note],
      ]}
    />
  );
}

function ConferenceEditor() {
  const { site, setSessions } = useSite();
  const { regs, attend } = useOps();
  const t = useUi();
  const [title, kind, track, place] = t.sessionFields.split(",");
  return (
    <div className="editor">
      <h1 className="display">{t.attendance}</h1>
      <p className="muted">{t.attendanceHint}</p>
      {regs.length === 0 && <p className="note">{t.noRegs}</p>}
      {regs.map((row) => (
        <article key={row.id} className="editor-card inline">
          <div>
            <strong>{row.name}</strong>
            <p className="muted">{row.id} · {row.attended ? t.attended : t.notIn}</p>
          </div>
          {!row.attended && (
            <button className="btn" type="button" onClick={() => attend(row.id)}>{t.markAttend}</button>
          )}
        </article>
      ))}
      <ListEditor
      title={t.sessions}
      items={site.sessions}
      onChange={setSessions}
      blank={() => ({ id: `s-${Date.now()}`, title: "جلسة جديدة", kind: "علمي", track: "صيدلة", place: "المسرح" })}
      fields={[
        ["title", title],
        ["kind", kind],
        ["track", track],
        ["place", place],
      ]}
    />
    </div>
  );
}

function ListEditor<T extends { id: string }>({
  title,
  items,
  onChange,
  blank,
  fields,
}: {
  title: string;
  items: T[];
  onChange: (items: T[]) => void;
  blank: () => T;
  fields: [keyof T, string][];
}) {
  const t = useUi();
  return (
    <div className="editor">
      <div className="inline">
        <h1 className="display">{title}</h1>
        <button className="btn" type="button" onClick={() => onChange([blank(), ...items])}>{t.add}</button>
      </div>
      {items.map((item) => (
        <article key={item.id} className="editor-card">
          {fields.map(([key, label]) => (
            <label key={String(key)}>
              {label}
              <input
                value={String(item[key] ?? "")}
                onChange={(e) =>
                  onChange(items.map((row) => (row.id === item.id ? { ...row, [key]: e.target.value } : row)))
                }
              />
            </label>
          ))}
          <button className="btn danger" type="button" onClick={() => onChange(items.filter((row) => row.id !== item.id))}>
            {t.remove}
          </button>
        </article>
      ))}
    </div>
  );
}

function CycleEditor() {
  const { site, startCycle } = useSite();
  const t = useUi();
  return (
    <div className="editor">
      <h1 className="display">{t.cycleTitle}</h1>
      <p>{t.cycleNow} {site.year}. {t.cycleBody}</p>
      <button className="btn" type="button" onClick={startCycle}>{t.cycleBtn}</button>
      {site.archives.length > 0 && <p className="muted">{t.savedTerms}: {site.archives.join(" · ")}</p>}
    </div>
  );
}
