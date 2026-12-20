"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

export type Role = "member" | "admin";

export type Session = {
  token: string;
  role: Role;
  email: string;
};

type Account = {
  email: string;
  password: string;
  role: Role;
};

const storageKey = "psf-session";

const demoAccounts: Account[] = [
  { email: "member@psf.najah.edu", password: "member123", role: "member" },
  { email: "admin@psf.najah.edu", password: "admin123", role: "admin" },
];

/**
 * Swap this function for a real request when the backend exists.
 * It should return a session token and role, and throw if the credentials fail.
 */
export async function authenticate(email: string, password: string): Promise<Session> {
  const account = demoAccounts.find(
    (item) => item.email === email.trim().toLowerCase() && item.password === password,
  );
  if (!account) throw new Error("invalid");
  return {
    token: `demo.${account.role}.${account.email}`,
    role: account.role,
    email: account.email,
  };
}

type AuthValue = {
  session: Session | null;
  ready: boolean;
  signIn: (email: string, password: string) => Promise<Session>;
  signOut: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Session;
        if (parsed?.token && (parsed.role === "member" || parsed.role === "admin") && parsed.email) {
          setSession(parsed);
        }
      }
    } catch {
      localStorage.removeItem(storageKey);
    }
    setReady(true);
  }, []);

  const value = useMemo<AuthValue>(() => ({
    session,
    ready,
    async signIn(email, password) {
      const next = await authenticate(email, password);
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSession(next);
      return next;
    },
    signOut() {
      localStorage.removeItem(storageKey);
      setSession(null);
    },
  }), [session, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

export function MemberGate({ children }: { children: ReactNode }) {
  const { session, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !session) router.replace("/login");
  }, [ready, session, router]);

  if (!ready || !session) return null;
  return <>{children}</>;
}
