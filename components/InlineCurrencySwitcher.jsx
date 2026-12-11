'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { useCurrency } from './CurrencyContext';
import styles from './InlineCurrencySwitcher.module.css';

export default function InlineCurrencySwitcher({ variant = 'pills', compact = false }) {
  const { currency, changeCurrency, currencies } = useCurrency();

  if (variant === 'select') {
    return (
      <span className={styles.selectWrap}>
        <Globe size={12} className={styles.icon} />
        <select
          value={currency}
          onChange={(e) => changeCurrency(e.target.value)}
          className={styles.select}
          aria-label="Change currency"
        >
          {Object.keys(currencies).map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
      </span>
    );
  }

  return (
    <div
      className={`${styles.pillsWrap} ${compact ? styles.compact : ''}`}
      role="group"
      aria-label="Select currency"
    >
      <Globe size={13} className={styles.icon} />
      <div className={styles.pillsGroup}>
        {Object.keys(currencies).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => changeCurrency(code)}
            className={`${styles.pill} ${currency === code ? styles.pillActive : ''}`}
            aria-pressed={currency === code}
          >
            {code}
          </button>
        ))}
      </div>
    </div>
  );
}
