import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact Compixor Support & Inquiries Team',
  description: 'Contact Compixor AI support for tool assistance, feature requests, or technical inquiries. Email support@compixor-ai.cloud.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Compixor Support & Inquiries Team | Compixor',
    description: 'Contact Compixor AI support for tool assistance, feature requests, or technical inquiries.',
    url: `${SITE_URL}/contact`,
    siteName: 'Compixor AI',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/brand/logo-512.png`,
        width: 512,
        height: 512,
        alt: 'Compixor AI Contact & Support',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Contact Compixor Support & Inquiries Team | Compixor',
    description: 'Contact Compixor AI support for tool assistance, feature requests, or technical inquiries.',
    images: [`${SITE_URL}/brand/logo-512.png`],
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

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Us | Compixor AI',
  description: 'Contact Compixor AI support for tool assistance, feature requests, or technical inquiries.',
  url: `${SITE_URL}/contact`,
  mainEntity: {
    '@type': 'Organization',
    name: 'Compixor AI',
    url: SITE_URL,
    email: 'support@compixor-ai.cloud',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Contact',
      item: `${SITE_URL}/contact`,
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can you recover a file I processed on Compixor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Compixor operates on a 100% zero-upload, client-side processing architecture. File transformations run strictly inside your browser memory (RAM) and are discarded immediately. Files never touch our servers.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are Compixor tools completely free for commercial use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. All Compixor tools are 100% free for personal and commercial usage with zero subscriptions, no hidden watermarks, and no sign-ups required.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I report a browser compatibility issue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Please include your browser name and version, your operating system, the specific tool URL, and any console error descriptions.',
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContactClient />
    </>
  );
}
