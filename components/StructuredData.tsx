import Script from 'next/script';

interface StructuredDataProps {
  locale: string;
}

export default function StructuredData({ locale }: StructuredDataProps) {
  const isHebrew = locale === 'he';
  
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: isHebrew ? 'מוש עץ' : 'Moshe Wood',
    description: isHebrew
      ? 'יצירות יפות וייחודיות המשלבות עץ טבעי עם שרף אפוקסי מודרני'
      : 'Beautiful, unique pieces that blend natural wood with modern epoxy resin',
    url: 'https://moshewood.com',
    telephone: '+972-50-123-4567',
    email: 'info@moshewood.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tel Aviv',
      addressCountry: 'IL',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Israel',
    },
    priceRange: '$$',
    image: 'https://moshewood.com/images/logo.jpg',
    sameAs: [],
  };

  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}