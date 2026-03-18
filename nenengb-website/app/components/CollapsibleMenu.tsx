'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProductModal, { Product } from './ProductModal';
import styles from './CollapsibleMenu.module.css';

const menuItems: Product[] = [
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
    id: 'kutsinta',
    name: 'Kutsinta',
    image: '/kutsinta.png',
    description: 'A chewy, amber-colored rice cake with a rich caramel flavor. Topped with freshly grated coconut for added texture and taste.',
    price: '₱120',
    ingredients: ['Tapioca Flour', 'Rice Flour', 'Brown Sugar', 'Lye Water', 'Fresh Coconut'],
  },
  {
    id: 'kalamay-hati',
    name: 'Kalamay Hati',
    image: '/kalamay-hati.png',
    description: 'A rich, sticky coconut milk and glutinous rice delicacy. Hand-stirred to perfection.',
    price: '₱100',
    ingredients: ['Glutinous Rice', 'Coconut Milk', 'Muscovado Sugar'],
  },
  {
    id: 'sapin-sapin',
    name: 'Sapin-sapin',
    image: '/sapin-sapin.png',
    description: 'A vibrant, layered rice cake that combines different flavors and colors in every bite. Sweet, sticky, and topped with toasted coconut for a nutty finish.',
    price: '₱130',
    ingredients: ['Glutinous Rice Flour', 'Coconut Milk', 'Sugar', 'Ube Flavor Extract', 'Toasted Coconut (Latik)'],
  },
  {
    id: 'puto-color',
    name: 'Puto Cheese',
    image: '/puto.png',
    description: 'Soft and fluffy steamed cakes made from all-purpose flour. Topped with melted cheese for a slightly savory and creamy finish.',
    price: '₱140',
    badge: 'BEST SELLER',
    ingredients: ['All-Purpose Flour', 'Sugar', 'Evaporated Milk', 'Baking Powder', 'Cheese'],
  },
  {
    id: 'suman-malagkit',
    name: 'Suman Malagkit',
    image: '/malagkit.png',
    description: 'Sticky rice delicacy wrapped in banana leaves, offering a rich and slightly sweet taste. Best served with sugar, chocolate, or ripe mango.',
    price: '₱550',
    badgeType: 'dark',
    ingredients: ['Glutinous Rice', 'Coconut Milk', 'Salt', 'Banana leaves'],
  },
  {
    id: 'macarons',
    name: 'Macaroons',
    image: '/macaroons.png',
    description: 'Delicate French-style cookies with a crisp shell and soft, flavorful filling. A colorful treat that melts in your mouth.',
    price: '₱550',
    badgeType: 'dark',
    ingredients: ['Almond Flour', 'Egg Whites', 'Granulated Sugar', 'Powdered Sugar', 'Butter Cream'],
  },
  {
    id: 'palitaw',
    name: 'Palitaw',
    image: '/palitaw.png',
    description: 'Soft, chewy rice cakes coated in sugar, sesame seeds, and coconut. A simple yet delightful Filipino classic.',
    price: '₱550',
    badgeType: 'dark',
    ingredients: ['Glutinous Rice Flour', 'Water', 'Grated Coconut', 'Sugar', 'Toasted Sesame Seeds'],
  },
  {
    id: 'customized-bilao',
    name: 'Customized Mixed Bilao',
    image: '/Bilao.png',
    description: 'A delicious mix of your favorite kakanin, beautifully arranged in a bilao. Great for sharing with family and friends on any occasion.',
    price: 'Starts at ₱600',
    badge: 'BEST SELLER',
    badgeType: 'dark',
    note: 'Message or call us to customize your bilao with your favorite kakanin and desired serving size.',
  },
];

export default function CollapsibleMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <>
      <section className={styles.section} aria-label="Our Menu Section">
        <div className={styles.headerWrap}>
          <div className={styles.headerContent}>
            <h2 className={styles.title}>Our Menu</h2>
            <p className={styles.description}>
              Experience the authentic taste of Filipino tradition with our handcrafted
              <br />
              rice cakes and kakanin, made fresh every morning using family recipes.
            </p>
          </div>

          <button
            className={styles.toggleBtn}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="menu-grid"
          >
            {isOpen ? 'HIDE FULL MENU' : 'VIEW FULL MENU'}
            <span className={`${styles.arrow} ${isOpen ? styles.arrowUp : ''}`}>▼</span>
          </button>
        </div>

        <div
          id="menu-grid"
          className={`${styles.gridContainer} ${isOpen ? styles.gridOpen : ''}`}
        >
          <div className={styles.grid}>
            {menuItems.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={styles.imageWrap}>
                  {item.badge && (
                    <span className={`${styles.badge} ${item.badgeType === 'green' ? styles.badgeGreen : styles.badgeDark}`}>
                      {item.badge}
                    </span>
                  )}
                  {/* Render the actual photo if provided, else show placeholder */}
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className={styles.productImage}
                      sizes="(max-width: 768px) 90vw, 300px"
                    />
                  ) : (
                    <div className={styles.placeholderImage}>
                      <span>Image Placeholder</span>
                    </div>
                  )}
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.productName}>{item.name}</h3>
                  <p className={styles.productDesc}>{item.description}</p>
                  <p className={styles.price}>{item.price}</p>
                  <button className={styles.viewBtn} onClick={() => openModal(item)}>
                    VIEW DETAILS
                  </button>
                </div>
              </article>
            ))}
          </div>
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
