"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";

export default function VerifyLookupPage() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  const router = useRouter();
  const [code, setCode] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = code.trim().replace(/^PSF-MEMBER:/, "");
    if (id) router.push(`/verify/${encodeURIComponent(id)}`);
  }

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{ar ? "تحقق" : "Verification"}</p>
          <h1 className="display">{ar ? "تحقق من بطاقة العضوية" : "Verify a membership card"}</h1>
        </div>
        <p className="lede">{ar ? "أدخل رمز البطاقة، أو امسح الرمز المطبوع عليها." : "Enter the card code, or scan the code printed on it."}</p>
      </header>
      <form className="form" onSubmit={submit}>
        <input value={code} onChange={(event) => setCode(event.target.value)} placeholder={ar ? "رمز البطاقة" : "Card code"} required />
        <button className="btn" type="submit">{ar ? "تحقق" : "Verify"}</button>
      </form>
    </main>
  );
}
