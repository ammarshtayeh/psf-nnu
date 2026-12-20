import type { CalendarEvent } from "./desk";
import type { Lang } from "./i18n";

export function whatsappHref(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function pageUrl(path: string) {
  if (typeof window === "undefined") return path;
  return `${window.location.origin}${path}`;
}

function stamp(date: string, time: string) {
  return `${date.replaceAll("-", "")}T${time.replace(":", "")}00`;
}

export function downloadEvent(event: CalendarEvent, lang: Lang) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PSF-NNU//Calendar//AR",
    "BEGIN:VEVENT",
    `UID:${event.id}@psf.najah.edu`,
    `DTSTART:${stamp(event.date, event.time)}`,
    `SUMMARY:${event.title[lang]}`,
    `LOCATION:${event.place[lang]}`,
    `DESCRIPTION:${event.detail[lang]}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
