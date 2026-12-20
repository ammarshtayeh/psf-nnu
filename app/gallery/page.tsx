"use client";

import { PageHead } from "@/components/PageHead";
import styles from "@/components/showcase.module.css";
import { useI18n } from "@/lib/i18n";
import { showcaseCopy } from "@/lib/showcase-copy";
import { useShowcase } from "@/lib/showcase-store";

export default function GalleryPage() {
  const { lang } = useI18n();
  const copy = showcaseCopy[lang];
  const { data, ready } = useShowcase();

  return (
    <main className="shell page">
      <PageHead kicker="PSF-NNU" title={copy.gallery} lede={copy.galleryIntro} />
      {ready && (data.photos.length > 0 ? (
        <div className={`section ${styles.galleryGrid}`}>
          {data.photos.map((photo) => (
            <figure className={styles.photo} key={photo.id}>
              <div className={styles.photoMedia}>
                <img src={photo.src} alt={photo.alt[lang]} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                {photo.sample && <span className={styles.badge}>{copy.photoSample}</span>}
              </div>
              <figcaption>
                <h2>{photo.title[lang]}</h2>
                {photo.caption[lang] && <p>{photo.caption[lang]}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : <p className="section note">{copy.noPhotos}</p>)}
    </main>
  );
}
