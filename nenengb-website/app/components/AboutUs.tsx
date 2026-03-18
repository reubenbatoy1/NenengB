'use client';

import { useState } from 'react';
import Image from 'next/image';
import StoryModal from './StoryModal';
import styles from './AboutUs.module.css';

export default function AboutUs() {
    const [isStoryOpen, setIsStoryOpen] = useState(false);

    return (
        <>
            <section id="about" className={styles.section} aria-label="About Us">
                <div className={styles.container}>
                    {/* Photo */}
                    <div className={styles.imageWrap}>
                        <Image
                            src="/aboutUs.png"
                            alt="Neneng B. Batoy — founder cooking traditional Filipino delicacies in her kitchen"
                            fill
                            className={styles.photo}
                            sizes="(max-width: 768px) 100vw, 420px"
                        />
                    </div>

                    {/* Text content */}
                    <div className={styles.content}>
                        <h2 className={styles.title}>ABOUT US</h2>
                        <p className={styles.body}>
                            Homemade authenticity and heritage, authentically, we became warming,
                            heritage and heritage.
                        </p>
                        <button
                            type="button"
                            className={styles.cta}
                            id="about-read-story"
                            aria-label="Read Our Story"
                            onClick={() => setIsStoryOpen(true)}
                        >
                            READ OUR STORY
                        </button>
                    </div>

                    {/* Banana leaf decoration */}
                    <div className={styles.leafDecor} aria-hidden="true">
                        <Image
                            src="/bananaleaf.png"
                            alt=""
                            width={90}
                            height={135}
                            className={styles.leafImg}
                        />
                    </div>
                </div>
            </section>

            {/* The Story Modal */}
            <StoryModal 
              isOpen={isStoryOpen} 
              onClose={() => setIsStoryOpen(false)} 
            />
        </>
    );
}
