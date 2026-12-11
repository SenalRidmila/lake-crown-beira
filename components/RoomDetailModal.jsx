'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, Bed, Users, CheckCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCurrency } from './CurrencyContext';
import { BLUR_DATA_URL } from './imageBlur';
import InlineCurrencySwitcher from './InlineCurrencySwitcher';
import styles from './RoomDetailModal.module.css';

export default function RoomDetailModal({ room, onClose, onBookRoom }) {
  const { formatPrice } = useCurrency();
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const touchStartXRef = useRef(null);

  const gallery = room
    ? room.gallery && room.gallery.length > 0
      ? room.gallery
      : [room.image]
    : [];

  const safeIndex = activeImgIndex < gallery.length ? activeImgIndex : 0;

  useEffect(() => {
    if (!room) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setActiveImgIndex((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setActiveImgIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [room, gallery.length, onClose]);

  if (!room) return null;

  const nextPhoto = () => setActiveImgIndex((prev) => (prev + 1) % gallery.length);
  const prevPhoto = () => setActiveImgIndex((prev) => (prev - 1 + gallery.length) % gallery.length);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || gallery.length <= 1) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) nextPhoto();
      else prevPhoto();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <span className={styles.tag}>{room.tag}</span>
            <h3 className={styles.title}>{room.name}</h3>
          </div>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close room details">
            <X size={20} />
          </button>
        </div>

        <div className={styles.body}>
          {/* Main Photo Gallery Slider */}
          <div className={styles.galleryWrap}>
            <div
              className={styles.mainImageFrame}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                src={gallery[safeIndex]}
                alt={`${room.name} - Photo ${safeIndex + 1}`}
                fill
                quality={85}
                sizes="(max-width: 680px) 94vw, 640px"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className={styles.mainImage}
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevPhoto}
                    className={`${styles.slideNavBtn} ${styles.slidePrevBtn}`}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    className={`${styles.slideNavBtn} ${styles.slideNextBtn}`}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <span className={styles.photoCounter}>
                    {safeIndex + 1} / {gallery.length}
                  </span>
                </>
              )}
            </div>
            {gallery.length > 1 && (
              <div className={styles.thumbnailsRow}>
                {gallery.map((thumb, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIndex(idx)}
                    className={`${styles.thumbBtn} ${
                      safeIndex === idx ? styles.thumbActive : ''
                    }`}
                  >
                    <Image
                      src={thumb}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      quality={75}
                      sizes="70px"
                      style={{ objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Specs */}
          <div className={styles.specsRow}>
            <div className={styles.specBox}>
              <Users size={16} className={styles.specIcon} />
              <span>{room.capacity}</span>
            </div>
            <div className={styles.specBox}>
              <Bed size={16} className={styles.specIcon} />
              <span>{room.beds}</span>
            </div>
          </div>

          <p className={styles.description}>{room.description}</p>

          {/* Full Features Checklist */}
          <div className={styles.featuresSection}>
            <h4 className={styles.featuresHeading}>Included in this suite:</h4>
            <div className={styles.featuresGrid}>
              {room.features.map((feat, idx) => (
                <div key={idx} className={styles.featureItem}>
                  <CheckCircle size={16} className={styles.checkIcon} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer with Price & Book Action */}
        <div className={styles.footer}>
          <div className={styles.priceCol}>
            <span className={styles.priceLabel}>Price per night:</span>
            <div className={styles.priceAmount}>
              {formatPrice(room.basePriceUsd)}
              <small> / night</small>
            </div>
            <div className={styles.currencyRow}>
              <InlineCurrencySwitcher compact />
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onBookRoom({ suiteType: room.id });
            }}
            className="btn btn-primary"
            id="room-modal-book-btn"
          >
            <span>BOOK THIS ROOM</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
