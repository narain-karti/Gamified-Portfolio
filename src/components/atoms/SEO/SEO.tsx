import React from 'react';
import { Helmet } from 'react-helmet-async';
import { NARAIN_PROFILE } from '@/data/portfolio-data';

const SITE_URL = 'https://narain-gamified-portfolio.vercel.app';

export const SEO: React.FC = () => {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL,
    mainEntity: {
      '@type': 'Person',
      name: NARAIN_PROFILE.name,
      alternateName: NARAIN_PROFILE.callsign,
      jobTitle: NARAIN_PROFILE.role,
      image: `${SITE_URL}/images/narain_hoodie.jpg`,
      url: SITE_URL,
      email: `mailto:${NARAIN_PROFILE.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressCountry: 'IN',
      },
      alumniOf: NARAIN_PROFILE.education.map((edu) => ({
        '@type': 'CollegeOrUniversity',
        name: edu.institution,
      })),
      sameAs: [
        NARAIN_PROFILE.github,
        NARAIN_PROFILE.linkedin,
        NARAIN_PROFILE.pypi,
        NARAIN_PROFILE.axowebUrl,
        NARAIN_PROFILE.eduviaUrl,
      ],
      description: NARAIN_PROFILE.positioningStatement,
      knowsAbout: NARAIN_PROFILE.domains,
    },
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>NARAIN.OS | Narain Karti — Gamified AI/ML &amp; Systems Portfolio</title>
      <meta name="description" content={NARAIN_PROFILE.headline} />
      <meta property="og:image" content={`${SITE_URL}/images/og-preview.jpg`} />
      <meta property="twitter:image" content={`${SITE_URL}/images/og-preview.jpg`} />
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
    </Helmet>
  );
};
