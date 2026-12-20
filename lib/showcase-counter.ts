const arabic = "٠١٢٣٤٥٦٧٨٩";
const eastern = "۰۱۲۳۴۵۶۷۸۹";
const digit = "[0-9٠-٩۰-۹]";
const group = "[,٬.\\u00a0\\u202f ]";
const number = new RegExp(`${digit}{1,3}(?:${group}${digit}{3})+(?!${digit})|${digit}+`);

/** Find the number in legacy labels (e.g. +1500 and 1,500+) without changing their final formatting. */
export function counterFrames(value: string) {
  const match = number.exec(value);
  if (!match) return null;
  const raw = match[0];
  const digits = raw.replace(/[٠-٩]/g, (char) => String(arabic.indexOf(char)))
    .replace(/[۰-۹]/g, (char) => String(eastern.indexOf(char)))
    .replace(/\D/g, "");
  const target = Number(digits);
  if (!Number.isSafeInteger(target) || !target) return null;

  const start = value.slice(0, match.index);
  const end = value.slice(match.index + raw.length);
  // Retain values such as 1.5K but don't misrepresent them as integer counts in flight.
  if (/^[.٫,][0-9٠-٩۰-۹]/.test(end)) return null;
  const separator = raw.match(/[,٬.\u00a0\u202f ]/)?.[0];
  const script = /[٠-٩]/.test(raw) ? arabic : /[۰-۹]/.test(raw) ? eastern : null;

  return (progress: number) => {
    if (progress >= 1) return value;
    let display = String(Math.round(target * (1 - (1 - progress) ** 3)));
    if (separator) display = display.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    if (script) display = display.replace(/\d/g, (char) => script[Number(char)]);
    return `${start}${display}${end}`;
  };
}
