export const dynamic = 'force-static';

import React from 'react';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { OG_IMAGE_URL } from '@/lib/seo-config';
import CompetitorAlternativePage, {
  type CompetitorAlternativeConfig,
} from '@/components/landing/CompetitorAlternativePage';

const PAGE_URL = `${SITE_URL}/smallpdf-alternative`;
const PAGE_TITLE =
  'Best Free Smallpdf Alternative (Unlimited Browser Tools, Zero Upload) | Compixor AI';
const PAGE_DESCRIPTION =
  'Tired of Smallpdf’s daily task cap and Pro paywalls? Compixor AI gives you unlimited browser-based PDF compression, merge/split, AES-256 locking, and Word/media tools with no sign-up.';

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
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: 'Compixor AI — Free Smallpdf Alternative',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_URL],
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
  badgeText: 'No Daily Task Cap · Local RAM & Encrypted HTTPS',
  h1Prefix: 'Best Free',
  h1Highlight: 'Smallpdf Alternative',
  heroLead:
    'Skip Smallpdf’s strict free daily task limit and Pro trial prompts. Compixor AI runs 9 core PDF, Word, and media tools locally in your browser RAM with zero uploads and zero sign-ups.',
  decisionSwitchBullets: [
    'You hit Smallpdf’s daily free task limit and want to compress, merge, split, or lock PDFs without waiting 24 hours.',
    'You want local browser-RAM execution for sensitive files instead of uploading every document to cloud servers.',
    'You need a fast, clean workspace with zero watermarks and no credit card or trial sign-up.',
  ],
  decisionStayBullets: [
    'Your team already pays for Smallpdf Pro/Team seats with shared cloud storage and centralized billing.',
    'You need formal multi-signer e-signature requests with signer tracking and audit logs.',
    'You want a Chrome extension or native mobile/desktop app tied to cloud document history.',
  ],
  comparisonIntro:
    'Smallpdf is polished, but its free tier caps daily tasks and locks strong compression and OCR behind a Pro subscription. Here is how Compixor AI stacks up.',
  comparisonRows: [
    {
      feature: 'Processing Model',
      compixor:
        '9 core tools run 100% locally in browser RAM (WebAssembly / Canvas). AI OCR, PDF-to-Word, and Passport Photo AI use encrypted HTTPS APIs with immediate deletion.',
      competitor:
        'Server-side cloud processing; files are uploaded to Smallpdf servers over TLS and auto-deleted after a short window.',
    },
    {
      feature: 'Free Daily Limits',
      compixor: 'Unlimited daily runs on browser tools—no 2-task cap or 24-hour lockout.',
      competitor: 'Strict free daily task limit (typically 2 free tasks/day) before prompting for a Pro trial.',
    },
    {
      feature: 'Account & Sign-Up',
      compixor: 'Zero account creation or email gate to process or download files.',
      competitor: 'Requires account/trial sign-up once the free daily allowance is exhausted or for Pro tools.',
    },
    {
      feature: 'Ads & Watermarks',
      compixor: 'No watermarks on downloads and no intrusive upgrade banners.',
      competitor: 'Clean UI, but frequent Pro upsells and locked “Strong Compression” / OCR buttons.',
    },
    {
      feature: 'Compress, Merge & Split',
      compixor: 'All compression levels, page merging, splitting, and rotation run free locally in RAM.',
      competitor: 'Basic compression is free within daily limits; Strong Compression requires Smallpdf Pro.',
    },
    {
      feature: 'Watermark & AES-256 Lock/Unlock',
      compixor: 'Local Add/Remove Watermark plus standard AES-256 Protect & Unlock PDF.',
      competitor: 'Protect and Unlock are available within the daily free task quota.',
    },
    {
      feature: 'OCR, Image-to-Word & PDF-to-Word',
      compixor: 'Neural OCR (Image to Word, 10+ languages) and editable PDF to Word over encrypted HTTPS.',
      competitor: 'OCR and certain Word conversions require Smallpdf Pro.',
      compixorHighlight: false,
    },
  ],
  whenToPickTitle: 'When to Pick Smallpdf Instead',
  whenToPickIntro:
    'While Compixor AI removes daily task limits and server uploads for core tools, Smallpdf can still make sense for specific team setups:',
  whenToPickPoints: [
    {
      title: 'Team Billing & Cloud Workspaces',
      detail:
        'If an organization needs centralized seat management, shared team folders, and enterprise invoicing, Smallpdf Team plans cover that.',
    },
    {
      title: 'Tracked e-Signature Workflows',
      detail:
        'If you send contracts to external recipients and need automated email reminders and completion certificates, Smallpdf eSign is built for that.',
    },
    {
      title: 'Cloud Storage & Mobile Sync',
      detail:
        'If you want your recent PDFs synced across a mobile app, browser extension, and Google Drive/Dropbox, Smallpdf’s cloud account provides sync.',
    },
  ],
  faqs: [
    {
      q: 'Does Compixor AI have a 2-task daily limit like Smallpdf?',
      a: 'No. Compixor AI has no daily task cap on its browser tools. Because PDF compression, merging, splitting, watermarking, and AES-256 encryption run in your own browser RAM, you can process as many files as you need.',
    },
    {
      q: 'Are my files private if I switch from Smallpdf to Compixor AI?',
      a: 'Yes. Nine core tools run 100% locally in your browser with zero file uploads. The three AI/biometric utilities (PDF to Word, Image to Word OCR, and Passport Photo AI background removal) transfer files over encrypted HTTPS to our dedicated backend API and delete them immediately after conversion.',
    },
    {
      q: 'Is strong PDF compression free on Compixor AI?',
      a: 'Yes. All compression presets and custom target-size options in PDF Compressor and Word Compressor are free with no Pro upgrade required.',
    },
    {
      q: 'Can I convert scanned images or PDFs to editable Word without Smallpdf Pro?',
      a: 'Yes. Both PDF to Word and Image to Word Converter (with 10+ language OCR) are free to use on Compixor AI without a subscription.',
    },
    {
      q: 'Do I need to start a 7-day free trial or enter a credit card?',
      a: 'Never. Compixor AI has no paywalls, no trial traps, and no account registration.',
    },
  ],
  otherAlternative: {
    href: '/ilovepdf-alternative',
    label: 'See iLovePDF Alternative',
    description: 'Comparing against iLovePDF’s cloud uploads and batch limits? View our iLovePDF vs Compixor AI guide.',
  },
};

export default function SmallpdfAlternativePage() {
  return <CompetitorAlternativePage config={smallpdfConfig} />;
}
