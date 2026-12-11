const FALLBACK_RATES = {
  USD: 1,
  LKR: 300,
  EUR: 0.94,
  GBP: 0.79,
};

function isValidRate(val) {
  return typeof val === 'number' && Number.isFinite(val) && val > 0;
}

async function fetchFromOpenErApi() {
  const res = await fetch('https://open.er-api.com/v6/latest/USD', {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`open.er-api HTTP ${res.status}`);
  const data = await res.json();
  const r = data?.rates;
  if (!r || !isValidRate(r.LKR) || !isValidRate(r.EUR) || !isValidRate(r.GBP)) {
    throw new Error('open.er-api missing expected currency rates');
  }
  return {
    base: 'USD',
    rates: {
      USD: 1,
      LKR: r.LKR,
      EUR: r.EUR,
      GBP: r.GBP,
    },
    updatedAt: data.time_last_update_utc || new Date().toISOString(),
    live: true,
  };
}

async function fetchFromCurrencyApi() {
  const res = await fetch(
    'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
    {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    }
  );
  if (!res.ok) throw new Error(`currency-api HTTP ${res.status}`);
  const data = await res.json();
  const r = data?.usd;
  if (!r || !isValidRate(r.lkr) || !isValidRate(r.eur) || !isValidRate(r.gbp)) {
    throw new Error('currency-api missing expected currency rates');
  }
  return {
    base: 'USD',
    rates: {
      USD: 1,
      LKR: r.lkr,
      EUR: r.eur,
      GBP: r.gbp,
    },
    updatedAt: data.date || new Date().toISOString(),
    live: true,
  };
}

export async function GET() {
  let payload = null;

  try {
    payload = await fetchFromOpenErApi();
  } catch {
    try {
      payload = await fetchFromCurrencyApi();
    } catch {
      payload = {
        base: 'USD',
        rates: FALLBACK_RATES,
        updatedAt: new Date().toISOString(),
        live: false,
      };
    }
  }

  return Response.json(payload, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
