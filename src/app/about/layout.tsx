import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us - Private In-Browser PDF & Photo Tools',
  description:
    'Learn about Compixor AI. Discover our atmospheric minimalism philosophy, zero-retention privacy standards, and high-performance file processing architecture.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Compixor AI — Private Client-Side Media & Document Toolkit',
    description:
      'Learn about Compixor AI. Discover our atmospheric minimalism philosophy, zero-retention privacy standards, and high-performance file processing architecture.',
    url: `${SITE_URL}/about`,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/images/og-banner-v2.png`,
        width: 1200,
        height: 630,
        alt: 'About Compixor AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Compixor AI — Private Client-Side Media & Document Toolkit',
    description:
      'Learn about Compixor AI. Discover our atmospheric minimalism philosophy, zero-retention privacy standards, and high-performance file processing architecture.',
    images: [`${SITE_URL}/images/og-banner-v2.png`],
  },
  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About', url: `${SITE_URL}/about` },
        ]}
      />
      {children}
    </>
  );
}
