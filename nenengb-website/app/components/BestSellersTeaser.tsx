import styles from './BestSellersTeaser.module.css';

export default function BestSellersTeaser() {
    return (
        <section className={styles.teaser} id="menu" aria-label="Best Sellers Section">
            <div className={styles.inner}>
                <div className={styles.textBlock}>
                    <h2 className={styles.title}>Neneng B's BEST SELLERS</h2>
                    <p className={styles.subtitle}>Playfair Display</p>
                </div>
                <div className={styles.leafDecor} aria-hidden="true">
                    <svg width="48" height="64" viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 2C14 14 4 26 4 40C4 54 13 62 24 62C35 62 44 54 44 40C44 26 34 14 24 2Z" fill="#4a9730" opacity="0.22" />
                        <line x1="24" y1="4" x2="24" y2="62" stroke="#4a9730" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
                        <path d="M24 20C18 27 11 33 8 42" stroke="#4a9730" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
                        <path d="M24 30C30 37 38 41 42 48" stroke="#4a9730" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
