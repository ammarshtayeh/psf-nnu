"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/store";

export function NoticeBar() {
  const path = usePathname();
  const { lang } = useI18n();
  const { site, ready } = useSite();
  if (path.startsWith("/admin") || !ready || !site.noticeOn || site.noticeDraft) return null;
  const text = (lang === "ar" ? site.noticeAr : site.noticeEn).trim();
  if (!text) return null;
  const href = site.noticeHref.startsWith("/") ? site.noticeHref : "";
  return (
    <div className="notice-bar" role="status">
      <div className="shell notice-bar-row">
        <p>{text}</p>
        {href && <Link href={href}>{lang === "ar" ? "التفاصيل" : "Details"}</Link>}
      </div>
    </div>
  );
}
