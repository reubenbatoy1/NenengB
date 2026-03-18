'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import styles from './ProductModal.module.css';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  alt?: string;
  featured?: boolean;
  badge?: string;
  badgeType?: 'green' | 'dark';
  ingredients?: string[];
  note?: string;
};

type ProductModalProps = {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  // Prevent body scroll when modal is open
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

  if (!isOpen || !product) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className={styles.contentWrap}>
          {/* Left: Image */}
          <div className={styles.imageSection}>
            <div className={styles.imageContainer}>
              {product.badge && (
                <span className={`${styles.badge} ${product.badgeType === 'green' ? styles.badgeGreen : styles.badgeDark}`}>
                  {product.badge}
                </span>
              )}
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={styles.productImage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className={styles.placeholderContainer}>
                  <span>Image Placeholder</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Details */}
          <div className={styles.detailSection}>
            <div className={styles.headerBlock}>
              <h2 id="modal-title" className={styles.title}>{product.name}</h2>
              <div className={styles.decorativeLine} aria-hidden="true"></div>
            </div>
            
            <p className={styles.price}>{product.price}</p>

            <div className={styles.textBlock}>
              <h3 className={styles.subhead}>Description</h3>
              <p className={styles.bodyText}>{product.description}</p>
            </div>

            {product.ingredients && product.ingredients.length > 0 && (
              <div className={styles.textBlock}>
                <h3 className={styles.subhead}>Ingredients</h3>
                <ul className={styles.ingredientList}>
                  {product.ingredients.map((ing, idx) => (
                    <li key={idx} className={styles.ingredientItem}>{ing}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.note && (
              <div className={styles.textBlock}>
                <h3 className={styles.subhead}>Note</h3>
                <p className={styles.bodyText}>{product.note}</p>
              </div>
            )}

            <div className={styles.actionBlock}>
              <a 
                href="https://m.me/100064029552106" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.messageBtn}
              >
                MESSAGE US TO ORDER
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
