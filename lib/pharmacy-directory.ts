import type { Lang } from "./i18n";
import { inferCity } from "./palestine-cities";

export type Localized = Record<Lang, string>;
export type Pharmacy = {
  id: string;
  name: Localized;
  address: Localized;
  about: Localized;
  city: Localized;
  acceptsTraining: boolean;
  image: string;
  lat: number;
  lon: number;
  source: string;
};

export const pharmacyPlaceholder = "/pharmacy-card.svg";

export const registry = "https://ppa.ps/PPAMS/Reports/PharmacyListReportPublic.php";

export const pharmacies: Pharmacy[] = [
  { id: "sabri", acceptsTraining: true, image: pharmacyPlaceholder, city: { ar: "نابلس", en: "Nablus" }, name: { ar: "صيدلية صبري", en: "Sabri Pharmacy" }, address: { ar: "شارع الأمير محمد، نابلس", en: "Prince Mohammad Street, Nablus" }, about: { ar: "صيدلية مجتمعية في شارع الأمير محمد بنابلس، مقابل منتزه جمال عبد الناصر حسب العنوان المنشور.", en: "A community pharmacy on Prince Mohammad Street in Nablus, across from Jamal Abdel Nasser Park according to its published address." }, lat: 32.22459, lon: 35.25395, source: "https://ps.geoview.info/sydlyt_sbry,4319784900n" },
  { id: "faiha", acceptsTraining: true, image: pharmacyPlaceholder, city: { ar: "نابلس", en: "Nablus" }, name: { ar: "صيدلية الفيحاء", en: "Al-Faiha Pharmacy" }, address: { ar: "شارع عمر بن الخطاب، نابلس", en: "Omar Ibn Al-Khattab Street, Nablus" }, about: { ar: "صيدلية مجتمعية قرب جامعة النجاح الوطنية، على شارع عمر بن الخطاب.", en: "A community pharmacy near An-Najah National University, on Omar Ibn Al-Khattab Street." }, lat: 32.22078, lon: 35.24550, source: "https://ps.geoview.info/sydlyt_alfyha,4708713490n" },
  { id: "osama", acceptsTraining: false, image: pharmacyPlaceholder, city: { ar: "نابلس", en: "Nablus" }, name: { ar: "صيدلية أسامة", en: "Osama Pharmacy" }, address: { ar: "أرض الغزالية، نابلس", en: "Al-Ghazaliyeh, Nablus" }, about: { ar: "صيدلية مجتمعية في منطقة أرض الغزالية بنابلس.", en: "A community pharmacy in the Al-Ghazaliyeh area of Nablus." }, lat: 32.22220, lon: 35.26164, source: "https://mapcarta.com/28491456" },
  { id: "walid", acceptsTraining: true, image: pharmacyPlaceholder, city: { ar: "نابلس", en: "Nablus" }, name: { ar: "صيدلية الوليد", en: "Al-Walid Pharmacy" }, address: { ar: "نابلس", en: "Nablus" }, about: { ar: "صيدلية مجتمعية داخل نابلس. العنوان التفصيلي يُراجع من سجل النقابة قبل الزيارة.", en: "A community pharmacy in Nablus. Check the syndicate register for the detailed address before visiting." }, lat: 32.22159, lon: 35.25935, source: "https://ps.geoview.info/sydlyt,6012423385n" },
  { id: "sharafa", acceptsTraining: false, image: pharmacyPlaceholder, city: { ar: "البيرة", en: "Al-Bireh" }, name: { ar: "صيدلية الشرفة", en: "Al-Sharafa Pharmacy" }, address: { ar: "البيرة، محافظة رام الله والبيرة", en: "Al-Bireh, Ramallah and Al-Bireh Governorate" }, about: { ar: "صيدلية في البيرة، وشارع سطح مرحبا مذكور في دليل العناوين المنشور.", en: "A pharmacy in Al-Bireh. Sath Marhaba Street is listed in the published address directory." }, lat: 31.89823, lon: 35.21078, source: "https://mapcarta.com/ar/N432284618" },
  { id: "deir-ballut", acceptsTraining: true, image: pharmacyPlaceholder, city: { ar: "دير بلوط", en: "Deir Ballut" }, name: { ar: "صيدلية دير بلوط", en: "Deir Ballut Pharmacy" }, address: { ar: "دير بلوط، سلفيت", en: "Deir Ballut, Salfit" }, about: { ar: "صيدلية في بلدة دير بلوط بمحافظة سلفيت.", en: "A pharmacy in the town of Deir Ballut, Salfit Governorate." }, lat: 32.06579, lon: 35.02551, source: "https://mapcarta.com/N432360810" },
  { id: "ur", acceptsTraining: false, image: pharmacyPlaceholder, city: { ar: "كفر عقب", en: "Kafr Aqab" }, name: { ar: "يورفارمسي (صيدليتك)", en: "UR Pharmacy" }, address: { ar: "شارع رام الله–القدس، كفر عقب", en: "Ramallah–Jerusalem Road, Kafr Aqab" }, about: { ar: "صيدلية على شارع رام الله–القدس في كفر عقب. التقديم للتدريب أو العمل يتم عبر نماذج موقعها، لا من هذه الصفحة.", en: "A pharmacy on the Ramallah–Jerusalem Road in Kafr Aqab. Training or job applications go through its own website forms, not this page." }, lat: 31.8782281, lon: 35.2191352, source: "https://urpharmacy.ps/contact-us/" },
];

export const opportunities = [
  {
    name: { ar: "كلية الصيدلة، جامعة النجاح", en: "Faculty of Pharmacy, An-Najah" },
    detail: { ar: "للتدريب الميداني، اسأل منسّق الكلية عن اعتماد الموقع والساعات قبل الاتفاق مع الجهة المستضيفة.", en: "For placements, confirm site approval and required hours with the faculty coordinator before making arrangements with a host." },
    action: { ar: "دليل التدريب العملي", en: "Practical training guide" },
    url: "https://pharmacy.najah.edu/ar/sh-akdymy/ly-ltdryb-laamly/",
  },
  {
    name: { ar: "يورفارمسي", en: "UR Pharmacy" },
    detail: { ar: "توفّر الصيدلية نموذجين منفصلين للتدريب والتوظيف. اختر المناسب وأرفق الوثائق المطلوبة؛ وجود النموذج لا يعني توفّر شاغر.", en: "The pharmacy provides separate training and employment forms. Choose the appropriate form and attach the requested documents; a form does not mean a position is open." },
    action: { ar: "نماذج التقديم المباشر", en: "Direct application forms" },
    url: "https://urpharmacy.ps/%d8%b7%d9%84%d8%a8-%d8%aa%d9%88%d8%b8%d9%8a%d9%81/",
  },
  {
    name: { ar: "Jobs.ps", en: "Jobs.ps" },
    detail: { ar: "ابحث عن «صيدلي»، «مساعد صيدلي» أو Pharmacy. قدّم عبر القناة المحددة في الإعلان، وأرفق السيرة الذاتية والمزاولة إذا طُلبت.", en: "Search for pharmacist, pharmacy assistant, or their Arabic equivalents. Apply through the channel named in the listing and attach a CV and license if requested." },
    action: { ar: "تصفّح أحدث الإعلانات", en: "Browse the latest listings" },
    url: "https://www.jobs.ps/jobs/latest",
  },
  {
    name: { ar: "نقابة صيادلة فلسطين", en: "Palestinian Pharmacists Syndicate" },
    detail: { ar: "تابع صفحة الشواغر، واستخدم سجل الصيدليات للتحقق من اسم الجهة وعنوانها عند الاستفسار.", en: "Check the vacancies page and use the public pharmacy register to confirm a name or address before contacting a pharmacy." },
    action: { ar: "صفحة الشواغر", en: "Vacancies page" },
    url: "https://www.ppa.ps/?page_id=115",
  },
];

export const employerListing = "https://lutheranworld.hire.trakstar.com/jobs/fk0z4a7?source=Jobs.ps";

function safeImage(value: unknown) {
  if (typeof value !== "string") return "";
  const src = value.trim();
  if (src.startsWith("/") && !src.startsWith("//") && !/[\\\s]/.test(src)) return src;
  return httpsUrl(src) ? src : "";
}

export function httpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

const pharmacyId = /^[A-Za-z0-9_-]{1,80}$/;

function textPair(value: unknown, required: boolean): Localized | null {
  if (!value || typeof value !== "object") return required ? null : { ar: "", en: "" };
  const pair = value as Partial<Localized>;
  const ar = typeof pair.ar === "string" ? pair.ar.trim() : "";
  const en = typeof pair.en === "string" ? pair.en.trim() : "";
  if (required && (!ar || !en)) return null;
  if (ar.length > 600 || en.length > 600) return null;
  return { ar, en };
}

/** Accepts older saved rows that predate the profile fields and fills them from the seed. */
export function normalizePharmacy(value: unknown): Pharmacy | null {
  if (!value || typeof value !== "object") return null;
  const p = value as Partial<Pharmacy>;
  const name = textPair(p.name, true);
  const address = textPair(p.address, true);
  const about = textPair(p.about, false);
  const seed = pharmacies.find((item) => item.id === p.id);
  const storedCity = textPair(p.city, false);
  const guessed = inferCity(`${address?.ar ?? ""} ${address?.en ?? ""}`);
  const city = storedCity?.ar && storedCity.en
    ? storedCity
    : seed?.city ?? (guessed ? { ar: guessed.ar, en: guessed.en } : { ar: "", en: "" });
  if (typeof p.id !== "string" || !pharmacyId.test(p.id) || !name || !address || !about) return null;
  if (typeof p.lat !== "number" || !Number.isFinite(p.lat) || Math.abs(p.lat) > 90) return null;
  if (typeof p.lon !== "number" || !Number.isFinite(p.lon) || Math.abs(p.lon) > 180) return null;
  if (typeof p.source !== "string" || !httpsUrl(p.source)) return null;
  return {
    id: p.id,
    name,
    address,
    about: about.ar || about.en ? about : seed?.about ?? about,
    city,
    acceptsTraining: typeof p.acceptsTraining === "boolean" ? p.acceptsTraining : seed?.acceptsTraining ?? false,
    image: safeImage(p.image) || seed?.image || pharmacyPlaceholder,
    lat: p.lat,
    lon: p.lon,
    source: p.source,
  };
}

export function validPharmacy(value: unknown): value is Pharmacy {
  return normalizePharmacy(value) !== null;
}

export function mapEmbed({ lat, lon }: Pharmacy) {
  const bbox = [
    Math.max(-180, lon - 0.0025), Math.max(-90, lat - 0.0015),
    Math.min(180, lon + 0.0025), Math.min(90, lat + 0.0015),
  ].map((coord) => coord.toFixed(7)).join(",");
  const query = new URLSearchParams({ bbox, layer: "mapnik", marker: `${lat},${lon}` });
  return `https://www.openstreetmap.org/export/embed.html?${query}`;
}

export function mapDestination(p: Pharmacy, lang: Lang, device: "apple" | "android" | "browser") {
  const point = `${p.lat},${p.lon}`;
  if (device === "apple") {
    return `https://maps.apple.com/?${new URLSearchParams({ ll: point, q: p.name[lang] })}`;
  }
  if (device === "android") {
    return `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: point })}`;
  }
  return `https://www.openstreetmap.org/?${new URLSearchParams({ mlat: String(p.lat), mlon: String(p.lon) })}#map=17/${p.lat}/${p.lon}`;
}
