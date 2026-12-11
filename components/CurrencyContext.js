'use client';

import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';

const CurrencyContext = createContext();

const STORAGE_KEY = 'lcb_currency_v2';
const RATES_CACHE_KEY = 'lcb_live_rates_v1';
const listeners = new Set();
let memoryCurrency = null;

const CURRENCY_META = {
  USD: { symbol: '$', label: 'USD ($)' },
  LKR: { symbol: 'Rs.', label: 'LKR (Rs)' },
  EUR: { symbol: '€', label: 'EUR (€)' },
  GBP: { symbol: '£', label: 'GBP (£)' },
};

const DEFAULT_RATES = {
  USD: 1,
  LKR: 300,
  EUR: 0.94,
  GBP: 0.79,
};

function subscribe(callback) {
  listeners.add(callback);
  const onStorage = (e) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot() {
  if (memoryCurrency && CURRENCY_META[memoryCurrency]) {
    return memoryCurrency;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && CURRENCY_META[saved]) {
      memoryCurrency = saved;
      return saved;
    }
  } catch {}
  return 'USD';
}

function getServerSnapshot() {
  return 'USD';
}

function formatDecimalAmount(amount) {
  const rounded = Math.round(amount * 100) / 100;
  if (Number.isInteger(rounded)) {
    return rounded.toLocaleString();
  }
  return rounded.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function CurrencyProvider({ children }) {
  const currency = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [rates, setRates] = useState(DEFAULT_RATES);
  const [ratesUpdatedAt, setRatesUpdatedAt] = useState(null);
  const [isLiveRates, setIsLiveRates] = useState(false);

  useEffect(() => {
    let active = true;
    const todayKey = new Date().toISOString().slice(0, 10);

    try {
      const cachedRaw = window.sessionStorage.getItem(RATES_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.date === todayKey && cached?.rates?.LKR) {
          Promise.resolve().then(() => {
            if (!active) return;
            setRates(cached.rates);
            setRatesUpdatedAt(cached.updatedAt || null);
            setIsLiveRates(Boolean(cached.live));
          });
          return () => {
            active = false;
          };
        }
      }
    } catch {}

    fetch('/api/exchange-rates')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.rates) return;
        const nextRates = {
          USD: 1,
          LKR: Number(data.rates.LKR) || DEFAULT_RATES.LKR,
          EUR: Number(data.rates.EUR) || DEFAULT_RATES.EUR,
          GBP: Number(data.rates.GBP) || DEFAULT_RATES.GBP,
        };
        setRates(nextRates);
        setRatesUpdatedAt(data.updatedAt || null);
        setIsLiveRates(Boolean(data.live));
        try {
          window.sessionStorage.setItem(
            RATES_CACHE_KEY,
            JSON.stringify({
              date: todayKey,
              rates: nextRates,
              updatedAt: data.updatedAt || null,
              live: Boolean(data.live),
            })
          );
        } catch {}
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const changeCurrency = (curr) => {
    if (CURRENCY_META[curr]) {
      memoryCurrency = curr;
      try {
        window.localStorage.setItem(STORAGE_KEY, curr);
      } catch {}
      listeners.forEach((listener) => listener());
    }
  };

  const convertUsd = (amountInUsd) => {
    const amount = Number(amountInUsd) || 0;
    const rate = rates[currency] || 1;
    return amount * rate;
  };

  const convertLkr = (amountInLkr) => {
    const amount = Number(amountInLkr) || 0;
    if (currency === 'LKR') return amount;
    const usdAmount = amount / (rates.LKR || DEFAULT_RATES.LKR);
    return usdAmount * (rates[currency] || 1);
  };

  const formatConverted = (convertedAmount) => {
    const info = CURRENCY_META[currency] || CURRENCY_META.USD;
    if (currency === 'LKR') {
      return `${info.symbol} ${Math.round(convertedAmount).toLocaleString()}`;
    }
    if (currency === 'USD') {
      return `${info.symbol}${formatDecimalAmount(convertedAmount)} USD`;
    }
    return `${info.symbol}${formatDecimalAmount(convertedAmount)}`;
  };

  const formatPrice = (amountInUsd) => formatConverted(convertUsd(amountInUsd));

  const formatPriceFromLkr = (amountInLkr) => formatConverted(convertLkr(amountInLkr));

  const formatCombinedPrice = (amountInUsd = 0, amountInLkr = 0) =>
    formatConverted(convertUsd(amountInUsd) + convertLkr(amountInLkr));

  const currencies = Object.keys(CURRENCY_META).reduce((acc, code) => {
    acc[code] = { ...CURRENCY_META[code], rate: rates[code] || DEFAULT_RATES[code] };
    return acc;
  }, {});

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        changeCurrency,
        formatPrice,
        formatPriceFromLkr,
        formatCombinedPrice,
        currencies,
        rates,
        ratesUpdatedAt,
        isLiveRates,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    return {
      currency: 'USD',
      changeCurrency: () => {},
      formatPrice: (p) => `$${formatDecimalAmount(Number(p) || 0)} USD`,
      formatPriceFromLkr: (lkr) =>
        `$${formatDecimalAmount((Number(lkr) || 0) / DEFAULT_RATES.LKR)} USD`,
      formatCombinedPrice: (usd = 0, lkr = 0) =>
        `$${formatDecimalAmount((Number(usd) || 0) + (Number(lkr) || 0) / DEFAULT_RATES.LKR)} USD`,
      currencies: CURRENCY_META,
      rates: DEFAULT_RATES,
      ratesUpdatedAt: null,
      isLiveRates: false,
    };
  }
  return context;
}
