"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useUi } from "@/lib/i18n";

export default function LoginPage() {
  const t = useUi();
  const router = useRouter();
  const { session, ready, signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!ready || !session) return;
    router.replace(session.role === "admin" ? "/admin" : "/account");
  }, [ready, session, router]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const next = await signIn(email, password);
      router.push(next.role === "admin" ? "/admin" : "/account");
    } catch {
      setError(t.loginError);
      setPending(false);
    }
  };

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.loginKicker}</p>
          <h1 className="display">{t.loginTitle}</h1>
        </div>
        <p className="lede">{t.loginLede}</p>
      </header>
      <form className="form section auth-card" onSubmit={submit}>
        <label>
          {t.loginEmail}
          <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          {t.loginPassword}
          <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        {error && <p className="note">{error}</p>}
        <button className="btn" type="submit" disabled={pending}>{t.signIn}</button>
        <p className="muted">{t.demoHint}</p>
      </form>
    </main>
  );
}
