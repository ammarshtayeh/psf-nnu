import type { Lang } from "./i18n";

export type PalestineCity = { id: string; ar: string; en: string };

export const palestineCities: PalestineCity[] = [
  { id: "jerusalem", ar: "القدس", en: "Jerusalem" },
  { id: "ramallah", ar: "رام الله", en: "Ramallah" },
  { id: "bireh", ar: "البيرة", en: "Al-Bireh" },
  { id: "nablus", ar: "نابلس", en: "Nablus" },
  { id: "hebron", ar: "الخليل", en: "Hebron" },
  { id: "bethlehem", ar: "بيت لحم", en: "Bethlehem" },
  { id: "jenin", ar: "جنين", en: "Jenin" },
  { id: "tulkarm", ar: "طولكرم", en: "Tulkarm" },
  { id: "qalqilya", ar: "قلقيلية", en: "Qalqilya" },
  { id: "salfit", ar: "سلفيت", en: "Salfit" },
  { id: "tubas", ar: "طوباس", en: "Tubas" },
  { id: "jericho", ar: "أريحا", en: "Jericho" },
  { id: "gaza", ar: "غزة", en: "Gaza" },
  { id: "khan-yunis", ar: "خان يونس", en: "Khan Yunis" },
  { id: "rafah", ar: "رفح", en: "Rafah" },
  { id: "deir-balah", ar: "دير البلح", en: "Deir al-Balah" },
  { id: "kafr-aqab", ar: "كفر عقب", en: "Kafr Aqab" },
  { id: "deir-ballut", ar: "دير بلوط", en: "Deir Ballut" },
];

const cityByName = new Map(
  palestineCities.flatMap((city) => [
    [city.ar, city],
    [city.en.toLocaleLowerCase("en"), city],
    [city.id, city],
  ]),
);

export function findCity(value: string) {
  const needle = value.trim();
  if (!needle) return undefined;
  return cityByName.get(needle) ?? cityByName.get(needle.toLocaleLowerCase("en"));
}

export function cityLabel(value: string, lang: Lang) {
  const city = findCity(value);
  return city ? city[lang] : value;
}

export function cityId(value: string) {
  return findCity(value)?.id ?? value.trim();
}

export function inferCity(text: string): PalestineCity | undefined {
  const haystack = text.toLocaleLowerCase("en");
  return [...palestineCities]
    .sort((a, b) => b.ar.length - a.ar.length)
    .find((city) => haystack.includes(city.ar) || haystack.includes(city.en.toLocaleLowerCase("en")));
}

export function citiesFrom(values: string[], lang: Lang) {
  const seen = new Map<string, string>();
  for (const value of values) {
    const id = cityId(value);
    if (!id || seen.has(id)) continue;
    seen.set(id, cityLabel(value, lang));
  }
  return [...seen.entries()]
    .map(([id, label]) => ({ id, label }))
    .sort((a, b) => a.label.localeCompare(b.label, lang));
}
