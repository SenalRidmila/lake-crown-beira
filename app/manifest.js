export default function manifest() {
  return {
    name: 'Lake Crown Beira',
    short_name: 'Lake Crown Beira',
    description:
      'Peaceful lakeside serviced residence overlooking Beira Lake and Colombo Lotus Tower in Colombo 02, Sri Lanka.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf8f5',
    theme_color: '#143d30',
    lang: 'en',
    categories: ['travel', 'hospitality', 'lifestyle'],
    icons: [
      {
        src: '/images/logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
