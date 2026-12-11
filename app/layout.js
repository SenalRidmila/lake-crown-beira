import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_URL = 'https://lakecrownbeira.com';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#143d30',
  colorScheme: 'light',
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lake Crown Beira | 2-Bedroom Serviced Apartment by Beira Lake, Colombo 02',
    template: '%s | Lake Crown Beira Colombo',
  },
  description:
    'Book Lake Crown Beira — a peaceful 2-bedroom serviced apartment overlooking Beira Lake & Colombo Lotus Tower in Colombo 02, Sri Lanka. From $68/night with AC, full kitchen, free WiFi, on-site parking & airport transfers.',
  applicationName: 'Lake Crown Beira',
  category: 'travel',
  keywords: [
    'Lake Crown Beira',
    'Lake Crown Beira Colombo',
    'Colombo 02 serviced apartment',
    '2 bedroom apartment Colombo',
    'Beira Lake accommodation Colombo',
    'Lotus Tower view apartment Colombo',
    'holiday rental Colombo Sri Lanka',
    'family apartment near Gangaramaya Temple',
    'short stay apartment Colombo 02',
    'Colombo City Centre nearby stay',
    'serviced apartment Sri Lanka',
    'Seema Malakaya nearby accommodation',
    'Colombo lakeside stay',
    'budget luxury apartment Colombo',
  ],
  authors: [{ name: 'Lake Crown Beira', url: SITE_URL }],
  creator: 'Lake Crown Beira',
  publisher: 'Lake Crown Beira',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: '/images/logo.png', type: 'image/png' }],
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: 'Lake Crown Beira | 2-Bedroom Lakeside Serviced Apartment in Colombo 02',
    description:
      'Where comfort meets elegance. Peaceful 2-bedroom serviced residence overlooking Beira Lake & Colombo Lotus Tower. Steps from Gangaramaya Temple, Seema Malakaya & CCC Mall. From $68 USD/night.',
    url: SITE_URL,
    siteName: 'Lake Crown Beira',
    images: [
      {
        url: '/images/hero-beira-lake.jpeg',
        width: 1200,
        height: 675,
        alt: 'Lake Crown Beira — 2-Bedroom Serviced Apartment overlooking Beira Lake and Colombo Lotus Tower',
      },
      {
        url: '/images/living-area.jpg',
        width: 1200,
        height: 800,
        alt: 'Lake Crown Beira Colombo — Comfortable Living Area with Lake Views',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lake Crown Beira | 2-Bedroom Lakeside Stay in Colombo, Sri Lanka',
    description:
      'Peaceful 2-bedroom serviced apartment overlooking Beira Lake & Colombo Lotus Tower. AC, full kitchen, free WiFi & parking from $68 USD/night.',
    images: ['/images/hero-beira-lake.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-US': SITE_URL,
      'en-LK': SITE_URL,
    },
  },
  other: {
    'geo.region': 'LK-11',
    'geo.placename': 'Colombo 02, Sri Lanka',
    'geo.position': '6.91645;79.85261',
    ICBM: '6.91645, 79.85261',
  },
};

export default function RootLayout({ children }) {
  // Comprehensive Schema.org @graph structured data for top Google Search & Rich Results visibility
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LodgingBusiness', 'VacationRental'],
        '@id': `${SITE_URL}/#lodging`,
        name: 'Lake Crown Beira',
        alternateName: 'Lake Crown Beira Colombo',
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.png`,
        image: [
          `${SITE_URL}/images/hero-beira-lake.jpeg`,
          `${SITE_URL}/images/living-area.jpg`,
          `${SITE_URL}/images/kitchen.jpg`,
          `${SITE_URL}/images/bedroom1.jpg`,
          `${SITE_URL}/images/bedroom2.jpg`,
          `${SITE_URL}/images/bathroom.jpg`,
        ],
        description:
          'Serene and elegant 2-bedroom serviced apartment overlooking scenic Beira Lake and the Colombo Lotus Tower in Colombo 02, Sri Lanka. Ideal for families, couples, and business travelers.',
        telephone: '+94766418199',
        email: 'lakecrownbeira@gmail.com',
        priceRange: '$68 USD / night',
        currenciesAccepted: 'USD, LKR, EUR, GBP',
        checkinTime: '14:00',
        checkoutTime: '11:00',
        petsAllowed: false,
        smokingAllowed: false,
        numberOfRooms: 2,
        hasMap: 'https://maps.app.goo.gl/2uN9A9GkPMsecEzm8',
        sameAs: [
          'https://www.facebook.com/share/18yHNTVT84/?mibextid=wwXIfr',
          'https://www.instagram.com/lakecrownbeira?cnvx=MWt6bG5tNDVocDJydg==',
          'https://www.tiktok.com/@lakecrownbeira?_r=1&_t=ZS-9C8hpsf1WMh',
          'https://maps.app.goo.gl/2uN9A9GkPMsecEzm8',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Beira Lake, Colombo 02',
          addressLocality: 'Colombo',
          addressRegion: 'Western Province',
          postalCode: '00200',
          addressCountry: 'LK',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 6.91645,
          longitude: 79.85261,
        },
        areaServed: {
          '@type': 'City',
          name: 'Colombo',
          addressCountry: 'LK',
        },
        containsPlace: {
          '@type': 'Accommodation',
          additionalType: 'https://schema.org/Apartment',
          name: 'Entire 2-Bedroom Serviced Residence',
          numberOfBedrooms: 2,
          numberOfBathroomsTotal: 1,
          occupancy: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 5,
          },
          amenityFeature: [
            { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Free High-Speed WiFi', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Fully Equipped Kitchen', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Hot and Cold Water Rain Shower', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Beira Lake & Lotus Tower View', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Smart TV with Netflix', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Free On-Site Parking', value: true },
            { '@type': 'LocationFeatureSpecification', name: 'Washing Machine', value: true },
          ],
        },
        makesOffer: {
          '@type': 'Offer',
          name: 'Entire 2-Bedroom Serviced Residence Nightly Rate',
          price: '68',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#accommodation`,
        },
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Free High-Speed Fiber WiFi', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Fully Equipped Kitchen', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Hot and Cold Water Shower', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Lotus Tower View', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Smart TV', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Free On-Site Parking', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Private Airport Transfer Available', value: true },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Lake Crown Beira',
        description: 'Luxury 2-bedroom lakeside serviced apartment in Colombo 02, Sri Lanka.',
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#lodging` },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: 'Lake Crown Beira | 2-Bedroom Serviced Apartment by Beira Lake, Colombo 02',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#lodging` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/hero-beira-lake.jpeg`,
        },
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What are the check-in and check-out times at Lake Crown Beira?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Check-in is from 2:00 PM onwards, and check-out is by 11:00 AM. Complimentary luggage storage is available, and early check-in or late check-out can be arranged subject to availability.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is parking available on premises?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, complimentary on-site parking is provided for guests, accommodating cars, SUVs, or passenger vans.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can we cook our own meals in the kitchen?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, the serviced kitchen is fully equipped with a gas hob stove, microwave oven, refrigerator/freezer, electric kettle, cookware, and dining dinnerware. Cargills Food City and Keells supermarkets are within 5 minutes walk.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do we reach Lake Crown Beira from Colombo Airport (CMB)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Bandaranaike International Airport (CMB) is approximately 32 km away (35–40 minutes via the Colombo–Katunayake Expressway). Private air-conditioned airport transfers are available upon booking request (9,000 LKR one-way or 14,000 LKR pickup & drop).',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the safety setup at Lake Crown Beira?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The property features secure locks, CCTV surveillance in building entryways, first aid kits, and safety emergency contacts.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the cancellation policy?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Free full cancellation is offered up to 48 hours before your scheduled arrival date. For last-minute changes, contact the management team directly via WhatsApp or phone.',
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
