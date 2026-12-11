'use client';

import { useEffect } from 'react';

const REVEAL_SELECTOR = '[data-card-reveal], [data-text-reveal], [data-image-reveal]';

export default function CardScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElement = (el) => {
      el.setAttribute('data-reveal-state', 'shown');
    };

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll(REVEAL_SELECTOR).forEach(revealElement);
      return;
    }

    const observed = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '50px 0px 50px 0px' }
    );

    const checkAndRegister = () => {
      const vh = window.innerHeight || 800;
      document
        .querySelectorAll(
          '[data-card-reveal]:not([data-reveal-state="shown"]), [data-text-reveal]:not([data-reveal-state="shown"]), [data-image-reveal]:not([data-reveal-state="shown"])'
        )
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh + 50 && rect.bottom >= -50) {
            revealElement(el);
            observer.unobserve(el);
          } else if (!observed.has(el)) {
            el.setAttribute('data-reveal-state', 'pending');
            observed.add(el);
            observer.observe(el);
          }
        });
    };

    checkAndRegister();

    const mutationObserver = new MutationObserver(() => {
      checkAndRegister();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('scroll', checkAndRegister, { passive: true });
    window.addEventListener('resize', checkAndRegister, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', checkAndRegister);
      window.removeEventListener('resize', checkAndRegister);
      // Clean up pending state so unmount/StrictMode never leaves any element invisible
      document.querySelectorAll('[data-reveal-state="pending"]').forEach((el) => {
        el.removeAttribute('data-reveal-state');
      });
    };
  }, []);

  return null;
}
