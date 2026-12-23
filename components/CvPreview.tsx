"use client";

import styles from "./cv-preview.module.css";

export type CvPreviewData = {
  mode: "built" | "file";
  fullName: string;
  phone: string;
  city: string;
  summary: string;
  education: string;
  experience: string;
  skills: string;
  fileName: string;
};

function lines(value: string) {
  return value.split(/\n+/).map((line) => line.trim()).filter(Boolean);
}

export function CvPreview({ lang, data }: { lang: "ar" | "en"; data: CvPreviewData }) {
  const ar = lang === "ar";
  const contact = [data.city, data.phone].filter(Boolean).join(" · ");
  const skills = data.skills.split(/[,،\n]/).map((item) => item.trim()).filter(Boolean);

  return (
    <article className={styles.sheet} aria-label={ar ? "معاينة السيرة الذاتية" : "CV preview"}>
      <header className={styles.head}>
        <p className={styles.kicker}>{ar ? "سيرة ذاتية" : "Curriculum vitae"}</p>
        <h2>{data.fullName || (ar ? "الاسم الكامل" : "Full name")}</h2>
        <p className={styles.contact}>{contact || (ar ? "المدينة · الهاتف" : "City · Phone")}</p>
      </header>

      {data.mode === "file" ? (
        <section>
          <h3>{ar ? "الملف المرفق" : "Attached file"}</h3>
          <p>{data.fileName || (ar ? "لم يُرفق ملف بعد." : "No file attached yet.")}</p>
        </section>
      ) : (
        <>
          <section>
            <h3>{ar ? "النبذة" : "Summary"}</h3>
            <p>{data.summary || (ar ? "ستظهر النبذة هنا." : "The summary will appear here.")}</p>
          </section>
          <section>
            <h3>{ar ? "التعليم" : "Education"}</h3>
            {lines(data.education).length
              ? lines(data.education).map((line) => <p key={line}>{line}</p>)
              : <p>{ar ? "سيظهر التعليم هنا." : "Education will appear here."}</p>}
          </section>
          <section>
            <h3>{ar ? "الخبرة والتدريب" : "Experience and training"}</h3>
            {lines(data.experience).length
              ? lines(data.experience).map((line) => <p key={line}>{line}</p>)
              : <p>{ar ? "ستظهر الخبرة هنا." : "Experience will appear here."}</p>}
          </section>
          <section>
            <h3>{ar ? "المهارات" : "Skills"}</h3>
            {skills.length
              ? <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              : <p>{ar ? "ستظهر المهارات هنا." : "Skills will appear here."}</p>}
          </section>
        </>
      )}
    </article>
  );
}
