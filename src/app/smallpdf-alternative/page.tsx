export const dynamic = 'force-static';

import React from 'react';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import CompetitorAlternativePage, {
  type CompetitorAlternativeConfig,
} from '@/components/landing/CompetitorAlternativePage';

const PAGE_URL = `${SITE_URL}/smallpdf-alternative`;
const PAGE_TITLE =
  'Free Smallpdf Alternative Without Daily Limits (No Upload) | Compixor AI';
const PAGE_DESCRIPTION =
  "Looking for sites like Smallpdf with no 2-task daily limit? Use Compixor AI's 12 free PDF, Word, and image tools locally in your browser—no upload, no sign-up.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Compixor AI',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/images/smallpdf-alternative-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Compixor AI free Smallpdf alternative with no daily limit and no signup',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/images/smallpdf-alternative-og.jpg'],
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

const smallpdfConfig: CompetitorAlternativeConfig = {
  slug: 'smallpdf-alternative',
  competitorName: 'Smallpdf',
  breadcrumbLabel: 'Smallpdf Alternative',
  badgeText: 'Smallpdf Free Alternative · No Daily Task Cap',
  h1: 'Free Smallpdf Alternative Without Daily Limits',
  heroLead:
    'If you are searching for a Smallpdf alternative without daily limit or Pro trial prompts, Compixor AI runs 9 core PDF, Word, and media tools in your browser RAM with no file upload and no sign-up.',
  heroImage: {
    src: '/images/smallpdf-alternative-og.webp',
    alt: 'Compixor AI free Smallpdf alternative with no daily limit and no signup',
  },
  decisionSwitchHeading: 'Choose a Smallpdf Alternative No Limit Toolkit If:',
  decisionSwitchBullets: [
    'You hit Smallpdf’s free plan limits as listed on their site at time of writing and want to compress, merge, split, or lock PDFs without waiting 24 hours.',
    'You prefer a Smallpdf alternative no signup experience where sensitive contracts stay on your device with no file upload.',
    'You need a private, offline-capable PDF compressor and Word/media suite with zero watermarks or credit card trials.',
  ],
  decisionStayHeading: 'Stick With Smallpdf If You Need:',
  decisionStayBullets: [
    'Your organization already pays for Smallpdf Pro or Team seats with centralized billing and shared cloud folders.',
    'You send formal multi-signer e-signature requests with signer tracking and audit certificates.',
    'You rely on a Chrome extension or native mobile/desktop app synced to cloud document history.',
  ],
  comparisonHeading: 'Smallpdf vs Compixor: Side-by-Side Comparison',
  comparisonIntro:
    'Smallpdf offers a polished cloud suite, but its free plan limits as listed on their site at time of writing cap daily tasks and gate strong compression and OCR behind Pro. Here is how Compixor AI compares as a Smallpdf free alternative.',
  lastCheckedText: 'Competitor free plan limits as listed on their site at time of writing. Last checked: December 2026.',
  comparisonRows: [
    {
      feature: 'Processing Model',
      compixor:
        '9 core tools run locally in browser RAM (WebAssembly / Canvas) with no file upload. AI OCR, PDF-to-Word, and Passport Photo AI use encrypted HTTPS APIs with immediate deletion.',
      competitor:
        'Cloud server processing; files are uploaded to Smallpdf servers over TLS and auto-deleted after a retention window.',
    },
    {
      feature: 'Free Daily Limits',
      compixor: 'No daily task cap or 24-hour lockout on browser tools.',
      competitor:
        'Free plan limits as listed on their site at time of writing cap free usage (typically 2 free tasks per day) before prompting for a Pro trial.',
    },
    {
      feature: 'Account & Sign-Up',
      compixor: 'Free PDF tools without account—no email, login, or trial card required.',
      competitor: 'Account or trial sign-up is prompted once the free daily allowance is used or when opening Pro features.',
    },
    {
      feature: 'Ads & Watermarks',
      compixor: 'Zero watermarks on downloads and no upgrade popups.',
      competitor: 'Clean workspace, though Pro locks appear on Strong Compression and OCR.',
    },
    {
      feature: 'Compress, Merge & Split',
      compixor:
        'Private, offline-capable PDF compressor, page merger, splitter, and Word compressor all run free in RAM.',
      competitor: 'Basic compression is free within daily limits; Strong Compression requires Smallpdf Pro.',
    },
    {
      feature: 'Watermark & AES-256 Lock/Unlock',
      compixor: 'Local Add/Remove Watermark plus standard AES-256 Protect & Unlock PDF.',
      competitor: 'Protect and Unlock are available within the free daily task quota.',
    },
    {
      feature: 'OCR, Image-to-Word & PDF-to-Word',
      compixor: 'Neural OCR (Image to Word, 10+ languages) and editable PDF to Word over encrypted HTTPS.',
      competitor: 'OCR and certain Office conversions require Smallpdf Pro.',
      compixorHighlight: false,
    },
  ],
  toolsHeading: 'Sites Like Smallpdf Free Unlimited: All 12 Compixor AI Tools',
  toolsIntro:
    'Every utility below opens immediately as free PDF tools without account walls, watermarks, or daily task counters.',
  whenToPickTitle: 'When to Pick Smallpdf Instead',
  whenToPickIntro:
    'Compixor AI is built for fast, private single-session tasks. Smallpdf still makes sense for specific cloud-connected team workflows:',
  whenToPickPoints: [
    {
      title: 'Team Billing & Cloud Workspaces',
      detail:
        'If your company needs centralized seat management, shared team folders, and enterprise invoicing, Smallpdf Team plans cover that.',
    },
    {
      title: 'Tracked e-Signature Workflows',
      detail:
        'If you send contracts to external recipients and need automated email reminders and completion certificates, Smallpdf eSign is built for that.',
    },
    {
      title: 'Cloud Storage & Mobile Sync',
      detail:
        'If you want recent PDFs synced across a mobile app, browser extension, and Google Drive/Dropbox, Smallpdf’s cloud account provides sync.',
    },
  ],
  faqHeading: 'Smallpdf Alternative FAQ',
  faqs: [
    {
      q: 'Why is Compixor AI a good Smallpdf alternative without daily limit?',
      a: 'Compixor AI runs 9 core tools—including PDF compression, merging, splitting, watermarking, and AES-256 encryption—directly in your browser RAM using WebAssembly. Because your own device handles the work with no file upload, there is no 2-task daily cap or 24-hour cooldown.',
    },
    {
      q: 'What makes Compixor different from other sites like Smallpdf free unlimited?',
      a: 'Many free sites still upload your files to remote servers and show banner ads. Compixor AI keeps 9 core utilities 100% local in your browser, while its 3 specialized AI/biometric tools (PDF to Word, Image to Word OCR, and Passport Photo AI) process files over encrypted HTTPS and delete them immediately after conversion.',
    },
    {
      q: 'Is Compixor AI a Smallpdf alternative no signup tool?',
      a: 'Yes. You can use all 12 tools as free PDF tools without account registration, email verification, or a 7-day trial credit card.',
    },
    {
      q: 'Is strong PDF compression free on Compixor AI?',
      a: 'Yes. Every compression preset and target-size control in our offline-capable PDF compressor and Word compressor is free without a Pro upgrade.',
    },
    {
      q: 'In Smallpdf vs Compixor, can I still convert scanned images or PDFs to Word?',
      a: 'Yes. Compixor AI includes free PDF to Word conversion and Image to Word OCR across 10+ languages over encrypted HTTPS.',
    },
  ],
  otherAlternative: {
    href: '/ilovepdf-alternative',
    label: 'See iLovePDF Alternative',
    description: 'Comparing against iLovePDF’s free plan file size and batch limits? View our iLovePDF vs Compixor breakdown.',
  },
};

export default function SmallpdfAlternativePage() {
  return <CompetitorAlternativePage config={smallpdfConfig} />;
}
