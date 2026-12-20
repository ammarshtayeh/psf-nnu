"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SiteSkeleton } from "@/components/SiteSkeleton";
import { useAuth } from "@/lib/auth";
import { useCampus } from "@/lib/campus-store";
import { useDesk } from "@/lib/desk-store";
import { useI18n } from "@/lib/i18n";
import { useOps } from "@/lib/ops";
import { useShowcase } from "@/lib/showcase-store";
import { useSite } from "@/lib/store";

export function SiteGate({ children }: { children: ReactNode }) {
  const i18n = useI18n();
  const auth = useAuth();
  const site = useSite();
  const ops = useOps();
  const showcase = useShowcase();
  const desk = useDesk();
  const campus = useCampus();
  const [held, setHeld] = useState(true);
  const ready = i18n.ready && auth.ready && site.ready && ops.ready && showcase.ready && desk.ready && campus.ready;

  useEffect(() => {
    const timer = window.setTimeout(() => setHeld(false), 520);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready || held) return <SiteSkeleton />;
  return children;
}
