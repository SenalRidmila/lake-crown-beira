'use client';

import React from 'react';
import Image from 'next/image';
import { Bed, Users, Check, ArrowRight, Eye } from 'lucide-react';
import { useCurrency } from './CurrencyContext';
import useMobileAutoSlider from './useMobileAutoSlider';
import { BLUR_DATA_URL } from './imageBlur';
import InlineCurrencySwitcher from './InlineCurrencySwitcher';
import styles from './AccommodationSection.module.css';

export const ROOMS_DATA = [
  {
    id: 'full-apartment',
    name: 'Entire 2-Bedroom Luxury Serviced Residence',
    tag: 'MOST POPULAR • ENTIRE PROPERTY',
    basePriceUsd: 68,
    image: '/images/hero-beira-lake.jpeg',
    gallery: [
      '/images/hero-beira-lake.jpeg',
      '/images/living-area.jpg',
      '/images/kitchen.jpg',
      '/images/bedroom1.jpg',
      '/images/bedroom2.jpg',
      '/images/bathroom.jpg',
    ],
    capacity: 'Up to 5 Guests',
    beds: 'Comfortable Beds + Second Bed Arrangement + Living Sofa',

    description:
      'The entire private residence reserved exclusively for you. Includes both air-conditioned bedrooms, comfortable living area, dining area, fully equipped modern kitchen, and modern bathroom overlooking Beira Lake & Colombo Lotus Tower.',
    features: [
      'Scenic Lake & Lotus Tower Views',
      'Fully Equipped Kitchen',
      'Dual Inverter AC in all rooms',
      'Smart TV with Netflix',
      'High-Speed Fiber Optical WiFi',
      'Hot & Cold Rain Shower Bathroom',
      'Washing Machine & Laundry facilities',
      'Free parking available on site',
    ],
  },
];

export default function AccommodationSection({ onOpenBooking, onSelectRoomDetails }) {
  const { formatPrice } = useCurrency();
  const totalPhotos = ROOMS_DATA[0]?.gallery?.length || 1;
  const {
    sliderRef: mobileGalleryRef,
    activeSlide: activePhotoIndex,
    scrollToSlide: scrollMobileGalleryTo,
    handleScroll: handleMobileGalleryScroll,
    pauseProps,
  } = useMobileAutoSlider({
    itemCount: totalPhotos,
    intervalMs: 3600,
    fullWidth: true,
  });

  return (
    <section id="accommodation" className={styles.accommodationSection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header" data-text-reveal="">
          <span className="section-tagline">STAY IN COLOMBO</span>
          <h2 className="section-title">Our Accommodation</h2>
          <p className="section-subtitle">
            Tailored comfort overlooking Beira Lake. Book the entire private serviced 2-bedroom
            residence for your Colombo visit.
          </p>
        </div>

        {/* Accommodation Cards Grid */}
        <div className={styles.roomsGrid}>
          {ROOMS_DATA.map((room) => (
            <div
              key={room.id}
              className={styles.roomCard}
              id={`room-card-${room.id}`}
              data-card-reveal=""
            >
              {/* Image Header with Tag & Badge (Desktop static / Mobile auto-slide gallery) */}
              <div className={styles.roomImageWrap}>
                <Image
                  src={room.image}
                  alt={`${room.name} — Beira Lake Colombo 02`}
                  fill
                  quality={85}
                  sizes="(max-width: 900px) 94vw, 500px"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className={`${styles.roomImage} ${styles.desktopImage}`}
                />

                <div
                  ref={mobileGalleryRef}
                  onScroll={handleMobileGalleryScroll}
                  {...pauseProps}
                  className={styles.mobilePhotoSlider}
                  aria-label="Swipe residence photos"
                >
                  {room.gallery.map((photoSrc, idx) => (
                    <div
                      key={photoSrc}
                      className={`${styles.mobileSlide} ${idx === activePhotoIndex ? styles.mobileSlideActive : ''
                        }`}
                    >
                      <Image
                        src={photoSrc}
                        alt={`${room.name} — Photo ${idx + 1}`}
                        fill
                        quality={85}
                        decoding="async"
                        sizes="(max-width: 768px) 94vw, 1px"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                        className={styles.roomImage}
                      />
                    </div>
                  ))}
                </div>

                <span className={styles.roomTag}>{room.tag}</span>

                <div className={styles.mobileSliderOverlay}>
                  <div className={styles.mobileDots}>
                    {room.gallery.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => scrollMobileGalleryTo(idx)}
                        className={`${styles.mobileDot} ${idx === activePhotoIndex ? styles.mobileDotActive : ''
                          }`}
                        aria-label={`View photo ${idx + 1} of ${room.gallery.length}`}
                      />
                    ))}
                  </div>
                  <span className={styles.mobilePhotoCounter}>
                    {activePhotoIndex + 1} / {room.gallery.length}
                  </span>
                </div>
              </div>

              {/* Room Content */}
              <div className={styles.roomBody}>
                <div className={styles.headerInfo}>
                  <h3 className={styles.roomTitle}>{room.name}</h3>
                  <div className={styles.priceBar}>
                    <div className={styles.priceRow}>
                      <span className={styles.fromText}>From</span>
                      <span className={styles.priceAmount}>{formatPrice(room.basePriceUsd)}</span>
                      <span className={styles.perNight}>/ night</span>
                    </div>
                    <InlineCurrencySwitcher compact />
                  </div>
                </div>

                <p className={styles.roomDescription}>{room.description}</p>

                {/* Specs Strip */}
                <div className={styles.specsStrip}>
                  <div className={styles.specItem}>
                    <Users size={16} className={styles.specIcon} />
                    <span>{room.capacity}</span>
                  </div>
                  <div className={styles.specItem}>
                    <Bed size={16} className={styles.specIcon} />
                    <span>{room.beds}</span>
                  </div>
                </div>

                {/* Features Highlights Checklist */}
                <ul className={styles.featuresList}>
                  {room.features.map((feat, idx) => (
                    <li key={idx} className={styles.featureItem}>
                      <Check size={15} className={styles.checkIcon} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className={styles.cardActions}>
                  <button
                    onClick={() => onOpenBooking({ suiteType: room.id })}
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    id={`btn-book-${room.id}`}
                  >
                    <span>BOOK SUITE</span>
                    <ArrowRight size={16} />
                  </button>

                  <button
                    onClick={() => onSelectRoomDetails && onSelectRoomDetails(room)}
                    className="btn btn-outline-gold"
                    id={`btn-details-${room.id}`}
                    title="View Full Room Details & Photos"
                  >
                    <Eye size={16} />
                    <span>DETAILS</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
