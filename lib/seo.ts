import site from '@/content/site.json';

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HealthClub', 'SportsActivityLocation'],
    name: site.brand.name,
    image: site.imagery.hero,
    telephone: site.contact.phone,
    url: 'https://lngymfitness.in',
    sameAs: [site.contact.instagram],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '163/3D, Saket Nagar, Habib Ganj',
      addressLocality: 'Bhopal',
      addressRegion: 'Madhya Pradesh',
      postalCode: '462024',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.location.geo.lat,
      longitude: site.location.geo.lng,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '05:30',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '06:00',
        closes: '21:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '07:00',
        closes: '13:00',
      },
    ],
  };
}
