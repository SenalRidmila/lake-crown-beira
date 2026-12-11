'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './MobileCarouselControls.module.css';

export default function MobileCarouselControls({
  count,
  activeIndex,
  onSelect,
  variant = 'light',
  label = 'Swipe to explore',
}) {
  if (!count || count <= 1) return null;

  const isDark = variant === 'dark';

  return (
    <div className={`${styles.controlsWrap} ${isDark ? styles.darkWrap : ''}`}>
      <div className={styles.hintRow}>
        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => onSelect(Math.max(0, activeIndex - 1))}
          disabled={activeIndex <= 0}
          aria-label="Previous slide"
        >
          <ChevronLeft size={16} />
        </button>

        <div className={styles.dots} role="tablist" aria-label={label}>
          {Array.from({ length: count }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Go to slide ${idx + 1} of ${count}`}
              onClick={() => onSelect(idx)}
              className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ''}`}
            />
          ))}
        </div>

        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => onSelect(Math.min(count - 1, activeIndex + 1))}
          disabled={activeIndex >= count - 1}
          aria-label="Next slide"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <span className={styles.counterText}>
        {label} • {activeIndex + 1} / {count}
      </span>
    </div>
  );
}
