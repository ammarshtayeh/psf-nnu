import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "اتحاد طلاب الصيدلة — جامعة النجاح",
    short_name: "PSF-NNU",
    description: "الموقع الرسمي لاتحاد طلاب الصيدلة في جامعة النجاح الوطنية.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F7F9FA",
    theme_color: "#1E97EA",
    lang: "ar",
    dir: "rtl",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
