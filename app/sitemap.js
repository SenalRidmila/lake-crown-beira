export default function sitemap() {
  const baseUrl = 'https://lakecrownbeira.com';
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/images/hero-beira-lake.jpeg`,
        `${baseUrl}/images/living-area.jpg`,
        `${baseUrl}/images/kitchen.jpg`,
        `${baseUrl}/images/bedroom1.jpg`,
        `${baseUrl}/images/bedroom2.jpg`,
        `${baseUrl}/images/bathroom.jpg`,
        `${baseUrl}/images/seema-malakaya.jpg`,
        `${baseUrl}/images/lotus%20tower.jpg`,
        `${baseUrl}/images/Colombo-City-Centre.jpg`,
        `${baseUrl}/images/galle-face.webp`,
        `${baseUrl}/images/logo.png`,
      ],
    },
  ];
}
