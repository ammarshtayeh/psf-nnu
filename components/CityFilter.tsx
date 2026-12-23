"use client";

import styles from "./city-filter.module.css";

export function CityFilter({
  lang,
  cities,
  value,
  onChange,
}: {
  lang: "ar" | "en";
  cities: { id: string; label: string }[];
  value: string;
  onChange: (next: string) => void;
}) {
  const ar = lang === "ar";
  return (
    <div className={styles.wrap}>
      <label className={styles.label}>
        {ar ? "المدينة" : "City"}
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={ar ? "تصفية حسب المدينة" : "Filter by city"}>
          <option value="">{ar ? "كل المدن" : "All cities"}</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>{city.label}</option>
          ))}
        </select>
      </label>
      <div className={styles.chips} role="group" aria-label={ar ? "مدن فلسطين" : "Palestinian cities"}>
        <button type="button" className={styles.chip} aria-pressed={value === ""} onClick={() => onChange("")}>
          {ar ? "الكل" : "All"}
        </button>
        {cities.map((city) => (
          <button key={city.id} type="button" className={styles.chip} aria-pressed={value === city.id} onClick={() => onChange(city.id)}>
            {city.label}
          </button>
        ))}
      </div>
    </div>
  );
}
