'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                {/* Logo */}
                <Link href="#home" className={styles.logoWrap} aria-label="Neneng B. Batoy Delicacies Home">
                    <Image
                        src="/newlogo.png"
                        alt="Neneng B. Batoy Delicacies Logo"
                        width={90}
                        height={70}
                        className={styles.logo}
                        priority
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className={styles.nav} aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <Link key={link.label} href={link.href} className={styles.navLink}>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Hamburger */}
                <button
                    className={styles.hamburger}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle mobile menu"
                    aria-expanded={menuOpen}
                >
                    <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
                    <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
                    <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        className={styles.mobileNavLink}
                        onClick={() => setMenuOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>
        </header>
    );
}
