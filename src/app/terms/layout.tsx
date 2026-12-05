import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms of Service - Free Private PDF Tools',
  description: 'Read Compixor AI terms of service. Learn about permitted use, zero-upload architecture, and full copyright ownership of your processed documents.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: 'Terms of Service — Free Client-Side Utilities | Compixor AI',
    description:
      'Read Compixor AI terms of service. Learn about permitted use, zero-upload architecture, and full copyright ownership of your processed documents and assets.',
    url: `${SITE_URL}/terms`,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/images/og-banner-v2.png`,
        width: 1200,
        height: 630,
        alt: 'Compixor AI Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service — Free Client-Side Utilities | Compixor AI',
    description:
      'Read Compixor AI terms of service. Learn about permitted use, zero-upload architecture, and full copyright ownership of your processed documents and assets.',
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

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Terms of Service', url: `${SITE_URL}/terms` },
        ]}
      />
      {children}
    </>
  );
}
