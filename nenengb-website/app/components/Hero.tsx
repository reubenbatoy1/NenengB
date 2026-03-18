'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    const [visible, setVisible] = useState(false);
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        // Trigger entrance animation after mount
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section id="home" className={styles.hero} ref={heroRef} aria-label="Hero section">
            {/* Background image */}
            <div className={styles.imageWrapper}>
                <Image
                    src="/HeroBG.png"
                    alt="Colorful Filipino kakanin delicacies on bamboo trays"
                    fill
                    priority
                    className={styles.heroImage}
                    sizes="100vw"
                />
                {/* Overlay gradient for text readability */}
                <div className={styles.overlay} />
            </div>

            {/* Content */}
            <div className={`${styles.content} ${visible ? styles.contentVisible : ''}`}>
                <h1 className={styles.headline}>
                    Authentic Filipino
                    <br />
                    Delicacies Made
                    <br />
                    with Love
                </h1>
                <a
                    href="#menu"
                    className={styles.cta}
                    id="hero-order-now"
                    aria-label="Order Now - View our menu"
                >
                    ORDER NOW
                </a>
            </div>

            {/* Bestsellers teaser */}
            <div className={styles.bestsellerTeaser}>
                <div className={styles.bestsellerInner}>
                    <span className={styles.bestsellerLabel}>BEST SELLERS</span>
                    <span className={styles.bestsellerSub}>Playfair Display</span>
                </div>
                <div className={styles.leafDecor} aria-hidden="true">
                    <svg width="48" height="60" viewBox="0 0 48 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 2C24 2 2 16 2 36C2 50 12 58 24 58C36 58 46 50 46 36C46 16 24 2 24 2Z" fill="#4a9730" opacity="0.25" />
                        <path d="M24 58V4" stroke="#4a9730" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M24 20C18 26 10 32 8 40" stroke="#4a9730" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                        <path d="M24 28C30 34 38 38 42 44" stroke="#4a9730" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
