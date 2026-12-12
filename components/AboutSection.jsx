'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronUp, Sparkles, CheckCircle2 } from 'lucide-react';
import MobileCarouselControls from './MobileCarouselControls';
import useMobileAutoSlider from './useMobileAutoSlider';
import { BLUR_DATA_URL } from './imageBlur';
import styles from './AboutSection.module.css';

const ROOM_PREVIEWS = [
  {
    id: 'living',
    name: 'LIVING AREA',
    image: '/images/living-area.jpg',
    tag: 'Comfort & Elegance',
    caption: 'Airy living area with Smart TV, dining space and lake breeze',
  },
  {
    id: 'kitchen',
    name: 'KITCHEN',
    image: '/images/kitchen.jpg',
    tag: 'Fully Equipped',
    caption: 'Modern cabinetry, refrigerator, gas hob & cookware',
  },
  {
    id: 'bedroom1',
    name: 'BEDROOM 1',
    image: '/images/bedroom1.jpg',
    tag: 'Master Suite',
    caption: 'Comfortable bed, AC, and peaceful Beira Lake views',
  },
  {
    id: 'bedroom2',
    name: 'BEDROOM 2',
    image: '/images/bedroom2.jpg',
    tag: 'Second Bedroom Suite',
    caption: 'Second bed arrangement, AC, bright windows & generous wardrobe',
  },
];

export default function AboutSection({ onSelectImage }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { sliderRef, activeSlide, scrollToSlide, handleScroll, pauseProps } =
    useMobileAutoSlider({
      itemCount: ROOM_PREVIEWS.length,
      intervalMs: 3600,
    });

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.aboutGrid}>
          {/* Left Column: Welcome text and Read More */}
          <div className={styles.textCol} data-text-reveal="">
            <div className={styles.badgeLine}>
              <span className={styles.welcomeTag}>WELCOME TO</span>
            </div>

            <h2 className={styles.heading}>LAKE CROWN BEIRA</h2>

            <p className={styles.mainDescription}>
              A serene and elegant place to relax with your family or loved ones.
              Overlooking the beautiful Beira Lake, our home offers you comfort,
              convenience and memorable stays in Colombo.
            </p>

            <div className={styles.highlightsList}>
              <div className={styles.highlightItem}>
                <CheckCircle2 size={18} className={styles.highlightIcon} />
                <span>Prime Colombo 02 location overlooking Beira Lake & Lotus Tower</span>
              </div>
              <div className={styles.highlightItem}>
                <CheckCircle2 size={18} className={styles.highlightIcon} />
                <span>Walking distance to Gangaramaya Temple & Colombo City Centre (CCC)</span>
              </div>
            </div>

            {/* Expandable Story Section */}
            {isExpanded && (
              <div className={styles.expandedContent}>
                <p>
                  At Lake Crown Beira, we believe a great vacation or business trip begins
                  with a sanctuary you look forward to returning to each evening. Our 2-bedroom
                  apartment has been meticulously curated with warm teak finishes, modern climate
                  control, plush hotel mattresses, and an authentic Sri Lankan touch of warm hospitality.
                </p>
                <p>
                  Whether you are waking up to misty lake sunrises, cooking a fresh meal in your
                  private kitchen, or strolling to Seema Malakaya temple just minutes away, Lake
                  Crown Beira provides unmatched tranquility without sacrificing proximity to
                  Colombo’s best dining, shopping malls, and cultural treasures.
                </p>
              </div>
            )}

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`btn btn-primary ${styles.readMoreBtn}`}
              id="about-read-more-btn"
              aria-expanded={isExpanded}
            >
              <span>{isExpanded ? 'READ LESS' : 'READ MORE'}</span>
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Right Column: 4 Room Photos Grid (Desktop) / Auto-Slide Carousel (Mobile) */}
          <div className={styles.photosCol}>
            <div
              ref={sliderRef}
              onScroll={handleScroll}
              {...pauseProps}
              className={styles.photosGrid}
            >
              {ROOM_PREVIEWS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`${styles.photoCard} ${
                    idx === activeSlide ? styles.slideActive : styles.slideInactive
                  }`}
                  data-card-reveal=""
                  style={{ '--card-delay': `${idx * 80}ms` }}
                  onClick={() => onSelectImage && onSelectImage(item.image, item.name)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (onSelectImage) onSelectImage(item.image, item.name);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  id={`about-card-${item.id}`}
                >
                  <div className={styles.imageWrap}>
                    <Image
                      src={item.image}
                      alt={`Lake Crown Beira Colombo — ${item.name} (${item.tag})`}
                      fill
                      quality={85}
                      decoding="async"
                      sizes="(max-width: 768px) 82vw, (max-width: 992px) 48vw, 26vw"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                      className={styles.roomImage}
                    />
                    <div className={styles.cardOverlay}>
                      <span className={styles.cardTag}>{item.tag}</span>
                      <span className={styles.cardCaption}>{item.caption}</span>
                    </div>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={styles.cardTitle}>{item.name}</span>
                    <Sparkles size={14} className={styles.sparkleIcon} />
                  </div>
                </div>
              ))}
            </div>

            <MobileCarouselControls
              count={ROOM_PREVIEWS.length}
              activeIndex={activeSlide}
              onSelect={scrollToSlide}
              label="Swipe rooms"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
