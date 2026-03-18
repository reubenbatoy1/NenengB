'use client';

import styles from './MapSection.module.css';

export default function MapSection() {
  return (
    <section className={styles.section} aria-label="Our Location">
      <div className={styles.container}>
        <div className={styles.headerWrap}>
          <h2 className={styles.title}>Come visit us!</h2>
        </div>
        <div className={styles.mapWrapper}>
          <iframe 
            src="https://maps.google.com/maps?q=7.0730211,125.6011246&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className={styles.iframe}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location for Batoy Delicacies"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
