import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    absolute: 'Compixor AI Privacy Policy | PDF & Document Tools',
  },
  description:
    'Read Compixor AI’s Privacy Policy to understand file processing, technical logs, browser storage, third-party services, and how our PDF and document tools handle data.',
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: 'Compixor AI Privacy Policy',
    description:
      'Learn how Compixor AI handles file processing, technical information, browser storage, and third-party processing across its document tools.',
    url: `${SITE_URL}/privacy`,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/images/og-banner-v2.png`,
        width: 1200,
        height: 630,
        alt: 'Compixor AI Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Compixor AI Privacy Policy',
    description:
      'Learn how Compixor AI handles file processing, technical information, browser storage, and third-party processing across its document tools.',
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

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Privacy Policy', url: `${SITE_URL}/privacy` },
        ]}
      />
      {children}
    </>
  );
}
