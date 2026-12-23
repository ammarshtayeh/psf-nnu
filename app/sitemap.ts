import type { MetadataRoute } from "next";
import { committeesSeed, news } from "@/lib/content";
import { pages, siteUrl } from "@/lib/seo";

const hidden = new Set(["/admin", "/login", "/account", "/passes"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.keys(pages).filter((path) => !hidden.has(path)),
    ...news.map((item) => `/news/${item.id}`),
    ...committeesSeed().map((item) => `/committees/${item.slug}`),
  ];
  return paths.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" || path === "/news" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
