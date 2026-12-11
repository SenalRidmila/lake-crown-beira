'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './LogoSplash.module.css';

export default function LogoSplash() {
  const [phase, setPhase] = useState('visible'); // 'visible' | 'exiting' | 'done'

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const immediateTimer = window.setTimeout(() => setPhase('done'), 0);
      return () => window.clearTimeout(immediateTimer);
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 1400);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1980);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const handleSkip = () => {
    if (phase === 'visible') {
      setPhase('exiting');
      window.setTimeout(() => setPhase('done'), 550);
    }
  };

  if (phase === 'done') return null;

  return (
    <div
      className={`${styles.splashOverlay} ${phase === 'exiting' ? styles.splashExit : ''}`}
      onClick={handleSkip}
      aria-hidden="true"
    >
      <div className={styles.ambientGlow} />

      <div className={styles.centerContent}>
        <div className={styles.logoStage}>
          <span className={styles.outerRing} />
          <span className={styles.pulseRing} />
          <div className={styles.logoCircle}>
            <Image
              src="/images/logo.png"
              alt="Lake Crown Beira"
              width={150}
              height={150}
              preload
              fetchPriority="high"
              quality={85}
              sizes="(max-width: 600px) 120px, 150px"
              className={styles.logoImage}
            />
          </div>
        </div>

        <div className={styles.brandBlock}>
          <p className={styles.brandTitle}>LAKE CROWN BEIRA</p>
          <span className={styles.goldLine} />
          <p className={styles.brandTagline}>Where comfort meets elegance</p>
        </div>

        <div className={styles.loaderTrack}>
          <span className={styles.loaderBar} />
        </div>
      </div>
    </div>
  );
}
