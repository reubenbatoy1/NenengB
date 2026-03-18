'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProductModal, { Product } from './ProductModal';
import styles from './BestSellers.module.css';

const products: Product[] = [
    {
        id: 'suman-balanghoy',
        name: 'Suman Balanghoy',
        image: '/balanghoy.png',
        description: 'A soft and mildly sweet cassava roll wrapped in banana leaves. Perfectly paired with sugar or coconut for a simple, comforting treat.',
        price: '₱150',
        badge: 'BEST SELLER',
        badgeType: 'green',
        ingredients: ['Cassava (Grated)', 'Muscovado Sugar', 'Fresh Coconut Milk', 'Banana leaves'],
    },
    {
        id: 'puto-bumbong',
        name: 'Puto Bumbong',
        description: 'Baked with love and traditional ingredients',
        price: '₱150',
        image: '/puto-bumbong.png',
        alt: 'Puto Bumbong - Purple sticky rice in bamboo',
        featured: true,
        ingredients: ['Glutinous Pirate Rice (Pirurutong)', 'Muscovado Sugar', 'Grated Coconut', 'Butter or Margarine'],
    },
    {
        id: 'puto-color',
        name: 'Puto Cheese',
        image: '/puto.png',
        description: 'Soft and fluffy steamed cakes made from all-purpose flour. Topped with melted cheese for a slightly savory and creamy finish.',
        price: '₱140',
        ingredients: ['All-Purpose Flour', 'Sugar', 'Evaporated Milk', 'Baking Powder', 'Cheese'],
    },
];

export default function BestSellers() {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const openModal = (product: Product) => {
        setSelectedProduct(product);
    };

    const closeModal = () => {
        setSelectedProduct(null);
    };

    return (
        <>
            <section id="menu" className={styles.section} aria-label="Best Sellers">
                {/* Background Leaves */}
                <div className={styles.leafLeft} aria-hidden="true">
                    <Image src="/bananaleaf.png" alt="" width={120} height={180} className={styles.leafImg} />
                </div>
                <div className={styles.leafRight} aria-hidden="true">
                    <Image src="/bananaleaf.png" alt="" width={100} height={150} className={`${styles.leafImg} ${styles.leafRightFlip}`} />
                </div>

                {/* Heading */}
                <div className={styles.heading}>
                    <div className={styles.titleWrap}>
                        <h2 className={styles.title}>BEST SELLERS</h2>
                        <p className={styles.subtitle}>Playfair Display</p>
                    </div>
                    <div className={styles.titleLeafDecor} aria-hidden="true">
                        <Image src="/bananaleaf.png" alt="" width={60} height={90} className={styles.leafImgSmall} />
                    </div>
                </div>

                {/* Cards grid */}
                <div className={styles.grid}>
                    {products.map((product) => (
                        <article
                            key={product.id}
                            className={`${styles.card} ${product.featured ? styles.cardFeatured : ''}`}
                            id={`product-${product.id}`}
                        >
                            <div className={styles.imageWrap}>
                                {product.image && (
                                    <Image
                                        src={product.image}
                                        alt={product.alt || product.name}
                                        fill
                                        className={styles.productImage}
                                        sizes="(max-width: 768px) 90vw, 300px"
                                    />
                                )}
                            </div>
                            <div className={styles.cardBody}>
                                <h3 className={styles.productName}>{product.name}</h3>
                                <p className={styles.productDesc}>{product.description}</p>
                                <p className={styles.price}>{product.price}</p>
                                <button
                                    className={styles.viewBtn}
                                    aria-label={`View details for ${product.name}`}
                                    onClick={() => openModal(product)}
                                >
                                    VIEW DETAILS
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <ProductModal
                isOpen={selectedProduct !== null}
                onClose={closeModal}
                product={selectedProduct}
            />
        </>
    );
}
