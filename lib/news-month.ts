const months: Record<string, number> = {
  "كانون الثاني": 1, يناير: 1, january: 1,
  شباط: 2, فبراير: 2, february: 2,
  آذار: 3, مارس: 3, march: 3,
  نيسان: 4, أبريل: 4, april: 4,
  أيار: 5, مايو: 5, may: 5,
  حزيران: 6, يونيو: 6, june: 6,
  تموز: 7, يوليو: 7, july: 7,
  آب: 8, أغسطس: 8, august: 8,
  أيلول: 9, سبتمبر: 9, september: 9,
  "تشرين الأول": 10, أكتوبر: 10, october: 10,
  "تشرين الثاني": 11, نوفمبر: 11, november: 11,
  "كانون الأول": 12, ديسمبر: 12, december: 12,
};

export function newsMonthKey(date: string) {
  const iso = date.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}`;
  const year = date.match(/(20\d{2})/);
  const monthName = Object.keys(months).sort((a, b) => b.length - a.length).find((name) => date.toLowerCase().includes(name.toLowerCase()));
  if (year && monthName) return `${year[1]}-${String(months[monthName]).padStart(2, "0")}`;
  return "undated";
}

export function newsMonthLabel(key: string, lang: "ar" | "en") {
  if (key === "undated") return lang === "ar" ? "بدون شهر محدد" : "No month given";
  const [year, month] = key.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
}
