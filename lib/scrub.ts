const replacements: [string, string][] = [
  ["وشركات الأدوية والمصانع", "وشركات الأدوية"],
  ["المؤتمر السنوي قسم داخل الموقع", "المؤتمر السنوي"],
  ["مرجع الاتحاد على مدار السنة:", ""],
  ["مرجع الاتحاد على مدار السنة", ""],
  ["مرجع الهيئة طول السنة", "اتحاد طلاب الصيدلة"],
  ["على مدار السنة", ""],
  ["طوال السنة", ""],
  ["طول السنة", ""],
  ["قسم داخل الموقع", "المؤتمر السنوي"],
  ["مصانع", "شركات"],
  ["المصانع", "الشركات"],
  ["والمصانع", ""],
  ["مصنع شريك", "جهة شريكة"],
  ["في مصنع", "لدى شركة"],
  ["مصنع", "شركة"],
];

export function scrubText(value: string) {
  const next = replacements.reduce((text, [from, to]) => text.replaceAll(from, to), value);
  return next.replace(/[ ]{2,}/g, " ").replace(/\s+([.،])/g, "$1").trim();
}

export function scrubValue<T>(value: T): T {
  if (typeof value === "string") return scrubText(value) as T;
  if (Array.isArray(value)) return value.map((item) => scrubValue(item)) as T;
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) next[key] = scrubValue(item);
    return next as T;
  }
  return value;
}
