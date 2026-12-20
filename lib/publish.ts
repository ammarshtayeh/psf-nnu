import type { NewsItem } from "./types";

export function isPublished(item: NewsItem) {
  return item.status !== "draft";
}

export function publishedNews(items: NewsItem[]) {
  return items.filter(isPublished);
}
