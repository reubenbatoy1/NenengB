'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import styles from './StoryModal.module.css';

type StoryModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function StoryModal({ isOpen, onClose }: StoryModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="story-title">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className={styles.contentWrap}>
          {/* Left: Beautiful atmospheric image */}
          <div className={styles.imageSection}>
            <div className={styles.imageContainer}>
              <Image
                src="/aboutUs.png"
                alt="Neneng B. Batoy, Founder"
                fill
                className={styles.heroImage}
                sizes="(max-width: 900px) 100vw, 50vw"
                priority
              />
            </div>
            {/* Decorative leaf overlapping the image */}
            <div className={styles.decorLeaf} aria-hidden="true">
              <Image src="/bananaleaf.png" alt="" width={150} height={200} className={styles.decorImg} />
            </div>
          </div>

          {/* Right: The elegant story */}
          <div className={styles.storySection}>
            <div className={styles.headerBlock}>
              <h2 id="story-title" className={styles.title}>My Journey</h2>
              <div className={styles.decorativeLine} aria-hidden="true"></div>
            </div>

            <div className={styles.textScroll}>
              <p className={styles.paragraph}>
                <span className={styles.dropcap}>M</span>y journey with kakanin started in our province, where I learned how to cook from my grandmother, my mama, my aunties, and other relatives. They taught me not just recipes, but the love and care that go into every dish. Those moments in the kitchen shaped my passion for making traditional Filipino delicacies.
              </p>
              
              <p className={styles.paragraph}>
                When I got married, I moved to Davao and started a new chapter in my life. Like many families, we faced financial challenges, and I wanted to help support my loved ones. I remembered everything I learned growing up, and I decided to start making and selling kakanin.
              </p>
              
              <p className={styles.paragraph}>
                I began selling at Bankerohan, starting small with whatever I could prepare each day. It wasn’t easy, but I kept going with determination, patience, and faith. Slowly, people started to notice and appreciate the taste of my kakanin.
              </p>
              
              <p className={styles.paragraph}>
                What started as a simple way to earn a living has now grown into my own business, known as Neneng B, and officially registered as Batoy Delicacies. Until today, I continue to make kakanin the same way I was taught—traditional, homemade, and made with love.
              </p>
              
              <p className={styles.highlightText}>
                This is more than just a business for me. It’s a story of family, hard work, and staying true to where I came from.
              </p>

              <div className={styles.signatureBlock}>
                <p className={styles.signOff}>With love,</p>
                <p className={styles.signatureName}>Neneng B. Batoy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
