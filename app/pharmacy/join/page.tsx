"use client";

import { FormEvent, useState } from "react";
import { PrivacyNote } from "@/components/PrivacyNote";
import { useI18n } from "@/lib/i18n";
import { palestineCities } from "@/lib/palestine-cities";
import { usePharmacyIntake } from "@/lib/pharmacy-intake-store";

const copy = {
  ar: {
    kicker: "دليل الصيدليات",
    title: "استمارة إضافة صيدلية",
    lede: "املأ بيانات الصيدلية. الطلب يبقى بانتظار موافقة إدارة الموقع، ولا يظهر في الدليل قبل الاعتماد.",
    nameAr: "اسم الصيدلية",
    nameEn: "الاسم بالإنجليزية، إن وُجد",
    address: "العنوان",
    city: "المدينة",
    choose: "اختر المدينة",
    phone: "هاتف التواصل",
    email: "البريد",
    about: "نبذة قصيرة",
    training: "تستقبل طلبة للتدريب",
    lat: "خط العرض",
    lon: "خط الطول",
    locate: "استخدم موقعي الحالي",
    source: "رابط الموقع أو الخريطة (HTTPS)، اختياري",
    send: "إرسال الطلب للمراجعة",
    saved: "وصل الطلب. لن يظهر في دليل الصيدليات إلا بعد موافقة الإدارة.",
    invalid: "تعذّر حفظ الطلب. أكمل الاسم والعنوان والمدينة والموقع.",
    locationDenied: "تعذّر قراءة الموقع. أدخل خط العرض وخط الطول يدوياً.",
  },
  en: {
    kicker: "Pharmacy directory",
    title: "Pharmacy addition form",
    lede: "Fill in the pharmacy details. The request waits for the site administrator and does not appear in the directory before approval.",
    nameAr: "Pharmacy name",
    nameEn: "English name, if available",
    address: "Address",
    city: "City",
    choose: "Choose a city",
    phone: "Contact phone",
    email: "Email",
    about: "Short description",
    training: "Accepting student trainees",
    lat: "Latitude",
    lon: "Longitude",
    locate: "Use my current location",
    source: "Website or map link (HTTPS), optional",
    send: "Send for review",
    saved: "The request was received. It will not appear in the pharmacy directory until an administrator approves it.",
    invalid: "The request was not saved. Complete the name, address, city, and location.",
    locationDenied: "The location could not be read. Enter latitude and longitude manually.",
  },
};

export default function PharmacyJoinPage() {
  const { lang } = useI18n();
  const t = copy[lang];
  const { submit } = usePharmacyIntake();
  const [status, setStatus] = useState("");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");

  function locate() {
    if (!navigator.geolocation) {
      setStatus(t.locationDenied);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLat(position.coords.latitude.toFixed(6));
        setLon(position.coords.longitude.toFixed(6));
        setStatus("");
      },
      () => setStatus(t.locationDenied),
    );
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) || "").trim();
    const result = submit({
      nameAr: field("nameAr"),
      nameEn: field("nameEn"),
      addressAr: field("address"),
      addressEn: "",
      cityId: field("city"),
      phone: field("phone"),
      email: field("email"),
      about: field("about"),
      acceptsTraining: data.get("training") === "on",
      lat: Number(lat),
      lon: Number(lon),
      source: field("source"),
    });
    setStatus(result === "saved" ? t.saved : t.invalid);
    if (result === "saved") {
      event.currentTarget.reset();
      setLat("");
      setLon("");
    }
  }

  return (
    <main className="shell page">
      <header className="index-hero">
        <div>
          <p className="kicker">{t.kicker}</p>
          <h1 className="display">{t.title}</h1>
        </div>
        <p className="lede">{t.lede}</p>
      </header>
      <form className="form" onSubmit={send}>
        <input name="nameAr" required maxLength={150} placeholder={t.nameAr} />
        <input name="nameEn" maxLength={150} placeholder={t.nameEn} />
        <input name="address" required maxLength={240} placeholder={t.address} />
        <label>
          {t.city}
          <select name="city" required defaultValue="">
            <option value="" disabled>{t.choose}</option>
            {palestineCities.map((city) => (
              <option key={city.id} value={city.id}>{city[lang]}</option>
            ))}
          </select>
        </label>
        <input name="phone" maxLength={40} placeholder={t.phone} />
        <input name="email" type="email" maxLength={120} placeholder={t.email} />
        <textarea name="about" maxLength={600} placeholder={t.about} />
        <label>
          <input name="training" type="checkbox" /> {t.training}
        </label>
        <div className="row">
          <input required inputMode="decimal" value={lat} onChange={(event) => setLat(event.target.value)} placeholder={t.lat} />
          <input required inputMode="decimal" value={lon} onChange={(event) => setLon(event.target.value)} placeholder={t.lon} />
        </div>
        <button className="btn" type="button" onClick={locate}>{t.locate}</button>
        <input name="source" type="url" maxLength={2048} placeholder={t.source} />
        <button className="btn gold" type="submit">{t.send}</button>
      </form>
      {status && <p className="note" role="status">{status}</p>}
      <PrivacyNote />
    </main>
  );
}
