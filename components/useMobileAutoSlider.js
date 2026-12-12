'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

export default function useMobileAutoSlider({
  itemCount,
  intervalMs = 3800,
  paused = false,
  fullWidth = false,
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const activeRef = useRef(0);
  const userPausedUntilRef = useRef(0);
  const isVisibleRef = useRef(false);

  const safeActive = itemCount > 0 ? Math.min(activeSlide, itemCount - 1) : 0;

  useEffect(() => {
    activeRef.current = safeActive;
  }, [safeActive]);

  const scrollToSlide = useCallback(
    (index, behavior = 'smooth') => {
      const el = sliderRef.current;
      if (!el || itemCount <= 0) return;
      const clamped = Math.min(itemCount - 1, Math.max(0, index));

      if (fullWidth) {
        el.scrollTo({ left: clamped * el.clientWidth, behavior });
      } else {
        const card = el.children[clamped];
        if (card) {
          const targetLeft = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
          el.scrollTo({ left: Math.max(0, targetLeft), behavior });
        }
      }

      activeRef.current = clamped;
      setActiveSlide(clamped);
    },
    [itemCount, fullWidth]
  );

  const scrollRafRef = useRef(null);

  const handleScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const el = sliderRef.current;
      if (!el || itemCount <= 0) return;

      if (fullWidth) {
        if (!el.clientWidth) return;
        const idx = Math.round(el.scrollLeft / el.clientWidth);
        const clamped = Math.min(itemCount - 1, Math.max(0, idx));
        if (clamped !== activeRef.current) {
          activeRef.current = clamped;
          setActiveSlide(clamped);
        }
        return;
      }

      const viewportCenter = el.scrollLeft + el.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      for (let i = 0; i < Math.min(itemCount, el.children.length); i++) {
        const child = el.children[i];
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(viewportCenter - childCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      if (closestIdx !== activeRef.current) {
        activeRef.current = closestIdx;
        setActiveSlide(closestIdx);
      }
    });
  }, [itemCount, fullWidth]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const pauseInteraction = useCallback((ms = 5000) => {
    userPausedUntilRef.current = Date.now() + ms;
  }, []);

  const resetToFirst = useCallback(() => {
    const el = sliderRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    }
    activeRef.current = 0;
    setActiveSlide(0);
    pauseInteraction(3500);
  }, [pauseInteraction]);

  // Track whether this slider is visible in the viewport before auto-sliding
  useEffect(() => {
    const el = sliderRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-slide smoothly ONLY on mobile viewports (<= 768px)
  useEffect(() => {
    if (itemCount <= 1 || paused) return;

    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const timer = window.setInterval(() => {
      if (!mobileQuery.matches || reducedMotionQuery.matches) return;
      if (!isVisibleRef.current || document.hidden) return;
      if (Date.now() < userPausedUntilRef.current) return;

      const nextIdx = (activeRef.current + 1) % itemCount;
      scrollToSlide(nextIdx, 'smooth');
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [itemCount, intervalMs, paused, scrollToSlide]);

  const pauseProps = {
    onTouchStart: () => pauseInteraction(6000),
    onTouchEnd: () => pauseInteraction(4500),
    onPointerDown: () => pauseInteraction(6000),
  };

  return {
    sliderRef,
    activeSlide: safeActive,
    scrollToSlide: (idx) => {
      pauseInteraction(5000);
      scrollToSlide(idx, 'smooth');
    },
    handleScroll,
    resetToFirst,
    pauseProps,
  };
}
