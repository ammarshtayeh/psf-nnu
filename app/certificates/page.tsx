"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";

export default function CertificatesPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const router = useRouter();
  const [code, setCode] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = code.trim().replace(/^.*\/certificates\//, "");
    if (id) router.push(`/certificates/${encodeURIComponent(id)}`);
  }

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "التحقق" : "Verification"}</p>
          <h1 className="display">{ar ? "التحقق من الشهادة" : "Verify a certificate"}</h1>
        </div>
        <p className="lede">{ar ? "أدخل رمز الشهادة كما يظهر على النسخة المطبوعة. النتيجة تعرض الاسم والمناسبة والسنة والحالة فقط." : "Enter the certificate code as printed. The result shows the name, occasion, year, and status only."}</p>
      </header>
      <form className="form" onSubmit={submit}>
        <input value={code} onChange={(event) => setCode(event.target.value)} required placeholder={ar ? "رمز الشهادة" : "Certificate code"} />
        <button className="btn" type="submit">{ar ? "تحقق" : "Verify"}</button>
      </form>
      <p className="note">{ar ? "الشهادة تصدر بعد تسجيل الحضور. السجل الحالي محفوظ في هذا المتصفح إلى أن يُربط الخادم." : "A certificate is issued after attendance is recorded. The current record stays in this browser until a server is connected."}</p>
    </main>
  );
}
