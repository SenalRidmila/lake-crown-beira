export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: 'https://lakecrownbeira.com/sitemap.xml',
    host: 'https://lakecrownbeira.com',
  };
}
