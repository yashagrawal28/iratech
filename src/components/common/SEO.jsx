import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { COMPANY_INFO } from '../../data/companyInfo';

const BASE_URL = import.meta.env.VITE_APP_URL || 'https://iratech.agency';
const DEFAULT_IMAGE = `${BASE_URL}/logo/concept-1/png/icon-512x512.png`;

export default function SEO({
  title,
  description = 'IRA TECH is a premium technology agency specializing in Web Development, CRM Solutions, E-commerce Platforms, and Business Automation for businesses in India and worldwide.',
  keywords = 'technology agency, web development, custom CRM, ecommerce platform, business automation, IRA TECH, India technology agency, international digital solutions',
  image = DEFAULT_IMAGE,
  type = 'website',
  schema,
}) {
  const location = useLocation();
  const canonicalUrl = `${BASE_URL}${location.pathname === '/' ? '' : location.pathname}`;
  const siteTitle = 'IRA TECH';
  const fullTitle = title ? `${title} | ${siteTitle}` : `${siteTitle} — Digital Solutions. Built for Growth.`;

  // Base Schema.org JSON-LD for Organization and ProfessionalService
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${BASE_URL}/#organization`,
    name: COMPANY_INFO.name,
    legalName: COMPANY_INFO.legalName,
    url: BASE_URL,
    logo: `${BASE_URL}/logo/concept-1/png/icon-512x512.png`,
    image: `${BASE_URL}/logo/concept-1/png/icon-512x512.png`,
    description: COMPANY_INFO.mission,
    telephone: COMPANY_INFO.contact.phoneIndia,
    email: COMPANY_INFO.contact.email,
    priceRange: '$$$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.4595',
      longitude: '77.0266',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: COMPANY_INFO.social.map((s) => s.url),
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Singapore' },
      { '@type': 'Country', name: 'Australia' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Core Technology Agency Services',
      itemListElement: COMPANY_INFO.services.map((svc, idx) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
        },
      })),
    },
  };

  const activeSchema = schema || baseSchema;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@iratech" />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(activeSchema)}
      </script>
    </Helmet>
  );
}
