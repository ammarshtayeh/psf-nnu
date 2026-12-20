import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "اتحاد طلاب الصيدلة — جامعة النجاح",
    short_name: "PSF-NNU",
    description: "التطبيق الرسمي لاتحاد طلاب الصيدلة في جامعة النجاح الوطنية.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait-primary",
    background_color: "#F7F9FA",
    theme_color: "#1E97EA",
    lang: "ar",
    dir: "rtl",
    categories: ["education", "medical"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "الأخبار", short_name: "الأخبار", url: "/news", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "الفعاليات", short_name: "الفعاليات", url: "/calendar", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "التدريب", short_name: "التدريب", url: "/training", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "حسابي", short_name: "حسابي", url: "/account", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
