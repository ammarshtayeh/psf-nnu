"use client";

import { useI18n } from "@/lib/i18n";

export function PrivacyNote() {
  const { lang } = useI18n();
  return (
    <p className="note">
      {lang === "ar"
        ? "ما ترسله يُحفظ في هذا المتصفح ويظهر لمسؤول الموقع فقط، ولا يُنشر للعامة. عند ربط الخادم تنتقل هذه البيانات إلى قاعدة محمية."
        : "What you send is saved in this browser and shown only to the site administrator. It is not published. When a server is connected, this data moves to a protected database."}
    </p>
  );
}
