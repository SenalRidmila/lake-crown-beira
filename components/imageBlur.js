// Lightweight warm champagne/emerald shimmer placeholder for instant blur-up loading
const BLUR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e9e2d4"/><stop offset="50%" stop-color="#ded6c5"/><stop offset="100%" stop-color="#c9d3cd"/></linearGradient></defs><rect width="16" height="10" fill="url(#g)"/></svg>`;

export const BLUR_DATA_URL = `data:image/svg+xml;base64,${
  typeof Buffer !== 'undefined'
    ? Buffer.from(BLUR_SVG).toString('base64')
    : btoa(BLUR_SVG)
}`;
