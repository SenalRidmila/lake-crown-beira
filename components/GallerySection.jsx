'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import MobileCarouselControls from './MobileCarouselControls';
import useMobileAutoSlider from './useMobileAutoSlider';
import { BLUR_DATA_URL } from './imageBlur';
import styles from './GallerySection.module.css';

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Lake Crown Beira & Colombo Lotus Tower',
    category: 'lake',
    src: '/images/hero-beira-lake.jpeg',
    caption: 'Serene dusk view of Lake Crown Beira with the iconic Colombo Lotus Tower illuminated across Beira Lake.',
  },
  {
    id: 2,
    title: 'Living Area & Lake View',
    category: 'living',
    src: '/images/living-area.jpg',
    caption: 'Sunlit living room with plush sofas, teak dining set, ambient lighting, and views of the lake.',
  },
  {
    id: 3,
    title: 'Master Suite Bedroom 1',
    category: 'bedrooms',
    src: '/images/bedroom1.jpg',
    caption: 'Comfortable bed, premium linens, air conditioning, reading sconces, and peaceful lake views.',
  },
  {
    id: 4,
    title: 'Fully Equipped Kitchen & Dining Space',
    category: 'kitchen',
    src: '/images/kitchen.jpg',
    caption: 'Modern cabinetry, refrigerator, gas hob, microwave oven, electric kettle, and cookware.',
  },
  {
    id: 5,
    title: 'Deluxe Family Suite Bedroom 2',
    category: 'bedrooms',
    src: '/images/bedroom2.jpg',
    caption: 'Second bed arrangement with comfortable beds, warm yellow runners, air conditioning, wardrobe, and garden window.',
  },
  {
    id: 6,
    title: 'Walk-in Rain Shower & Vanity',
    category: 'kitchen',
    src: '/images/bathroom.jpg',
    caption: 'Modern bathroom with 24/7 hot and cold water mixer, glass walk-in rain shower, and backlit vanity.',
  },
  {
    id: 7,
    title: 'Seema Malakaya Floating Temple',
    category: 'lake',
    src: '/images/seema-malakaya.jpg',
    caption: 'The famous Geoffrey Bawa-designed floating temple on Beira Lake, just a 350-meter scenic stroll away.',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'ALL PHOTOS' },
  { id: 'bedrooms', label: 'BEDROOMS' },
  { id: 'living', label: 'LIVING & DINING' },
  { id: 'kitchen', label: 'KITCHEN & BATH' },
  { id: 'lake', label: 'BEIRA LAKE & CITY' },
];

export default function GallerySection() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartXRef = useRef(null);

  const filteredItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const { sliderRef, activeSlide, scrollToSlide, handleScroll, resetToFirst, pauseProps } =
    useMobileAutoSlider({
      itemCount: filteredItems.length,
      intervalMs: 3800,
      paused: lightboxIndex !== null,
    });

  const handleFilterChange = (catId) => {
    setFilter(catId);
    resetToFirst();
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e) => {
    if (e) e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevImage = (e) => {
    if (e) e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleLightboxTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleLightboxTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) nextImage();
      else prevImage();
    }
  };

  return (
    <section id="gallery" className={styles.gallerySection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header" data-text-reveal="">
          <span className="section-tagline">PHOTO TOUR</span>
          <h2 className="section-title">Experience Lake Crown Beira</h2>
          <p className="section-subtitle">
            Take a visual tour of our modern serviced residence, peaceful interiors,
            and prime waterfront surroundings.
          </p>
        </div>

        {/* Filter Pills */}
        <div className={styles.filterBar}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleFilterChange(cat.id)}
              className={`${styles.filterBtn} ${filter === cat.id ? styles.filterActive : ''}`}
              id={`gallery-filter-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid (Desktop) / Auto-Slide Carousel (Mobile) */}
        <div className={styles.sliderOuter}>
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            {...pauseProps}
            className={styles.galleryGrid}
          >
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className={`${styles.galleryCard} ${idx === 0 ? styles.featuredCard : ''} ${
                  idx === activeSlide ? styles.slideActive : styles.slideInactive
                }`}
                data-card-reveal=""
                style={{ '--card-delay': `${Math.min(idx, 5) * 70}ms` }}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                id={`gallery-item-${item.id}`}
              >
                <Image
                  src={item.src}
                  alt={`Lake Crown Beira Colombo — ${item.title}`}
                  fill
                  quality={85}
                  decoding="async"
                  sizes={
                    idx === 0
                      ? '(max-width: 768px) 86vw, (max-width: 900px) 96vw, 66vw'
                      : '(max-width: 768px) 86vw, (max-width: 900px) 48vw, 32vw'
                  }
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className={styles.galleryImg}
                />
                <div className={styles.overlay}>
                  <div className={styles.zoomCircle}>
                    <ZoomIn size={20} className={styles.zoomIcon} />
                  </div>
                  <h4 className={styles.itemTitle}>{item.title}</h4>
                  <p className={styles.itemCaption}>{item.caption}</p>
                </div>
              </div>
            ))}
          </div>

          <MobileCarouselControls
            count={filteredItems.length}
            activeIndex={activeSlide}
            onSelect={scrollToSlide}
            label="Swipe gallery"
          />
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="modal-overlay" onClick={closeLightbox}>
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className={styles.lightboxCloseBtn}
              aria-label="Close photo lightbox"
              id="lightbox-close-btn"
            >
              <X size={26} />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className={`${styles.navArrow} ${styles.prevArrow}`}
              aria-label="Previous photo"
              id="lightbox-prev-btn"
            >
              <ChevronLeft size={32} />
            </button>

            <button
              onClick={nextImage}
              className={`${styles.navArrow} ${styles.nextArrow}`}
              aria-label="Next photo"
              id="lightbox-next-btn"
            >
              <ChevronRight size={32} />
            </button>

            {/* Main Lightbox Image (Touch Swipe Enabled) */}
            <div
              className={styles.lightboxImageWrap}
              onTouchStart={handleLightboxTouchStart}
              onTouchEnd={handleLightboxTouchEnd}
            >
              <Image
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].title}
                fill
                quality={85}
                sizes="(max-width: 768px) 96vw, 1000px"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className={styles.lightboxImage}
              />
            </div>

            {/* Lightbox Info Bar */}
            <div className={styles.lightboxInfo}>
              <div className={styles.lightboxTitleRow}>
                <h3 className={styles.lightboxTitle}>
                  {filteredItems[lightboxIndex].title}
                </h3>
                <span className={styles.lightboxCounter}>
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <p className={styles.lightboxCaption}>
                {filteredItems[lightboxIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
