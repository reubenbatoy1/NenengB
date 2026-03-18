'use client';

import { useState } from 'react';
import styles from './OrderCTA.module.css';

export default function OrderCTA() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setEmail('');
    };

    return (
        <section id="contact" className={styles.section} aria-label="Order Online">
            <div className={styles.container}>
                {/* Left column */}
                <div className={styles.left}>
                    <h2 className={styles.title}>ORDER ONLINE</h2>

                    {/* Phone */}
                    <a href="tel:+639553440840" className={styles.phoneLink} aria-label="Call us at 0955-344-0840">
                        <span className={styles.phoneIcon} aria-hidden="true">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                        <span>0955-344-0840</span>
                    </a>

                    {/* Messenger button */}
                    <a
                        href="https://m.me/100064029552106"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.messengerBtn}
                        id="cta-messenger"
                        aria-label="Message us on Messenger"
                    >
                        <span className={styles.messengerIcon} aria-hidden="true">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.936 1.47 5.556 3.77 7.27V22l3.463-1.899c.925.254 1.905.392 2.917.392C17.523 20.493 22 16.35 22 11.243 22 6.145 17.523 2 12 2zm1.2 12.3L10.8 11.7l-4.2 2.6 4.8-5.1 2.4 2.6 4.2-2.6-4.8 5.1z" />
                            </svg>
                        </span>
                        MESSAGE US ON MESSENGER
                    </a>
                </div>

                {/* Right column - form */}
                <div className={styles.right}>
                    <p className={styles.newsletterText}>Get a Taste of Tradition<br/>Subscribe for Kakanin Updates!</p>
                    <form onSubmit={handleSubmit} className={styles.form} noValidate>
                        <div className={styles.field}>
                            <label htmlFor="newsletter-email" className={styles.srOnly}>Email address</label>
                            <input
                                id="newsletter-email"
                                name="email"
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={styles.input}
                                required
                                aria-required="true"
                            />
                        </div>
                        <button
                            type="submit"
                            className={`${styles.submitBtn} ${submitted ? styles.submitSuccess : ''}`}
                            id="cta-subscribe"
                        >
                            {submitted ? '✓ Subscribed!' : 'SUBSCRIBE'}
                        </button>
                    </form>
                </div>
            </div>

            {/* Footer */}
            <footer className={styles.footer}>
                <p className={styles.copyright}>© Copyright All. Batoy Delicacies.</p>
                <div className={styles.socials}>
                    {/* Facebook */}
                    <a 
                        href="https://www.facebook.com/profile.php?id=100064029552106" 
                        className={styles.socialLink} 
                        aria-label="Follow us on Facebook" 
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                        </svg>
                    </a>
                </div>
            </footer>
        </section>
    );
}
