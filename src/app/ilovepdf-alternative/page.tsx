export const dynamic = 'force-static';

import React from 'react';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import CompetitorAlternativePage, {
  type CompetitorAlternativeConfig,
} from '@/components/landing/CompetitorAlternativePage';

const PAGE_URL = `${SITE_URL}/ilovepdf-alternative`;
const PAGE_TITLE =
  'Free iLovePDF Alternative With No File Limit (Zero Upload) | Compixor AI';
const PAGE_DESCRIPTION =
  'Need an iLovePDF alternative without task caps or 15MB file limits? Run PDF compress, merge, split, OCR, and Word tools in your browser with zero sign-up.';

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
        url: '/images/ilovepdf-alternative-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Compixor AI free iLovePDF alternative with no file limit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/images/ilovepdf-alternative-og.jpg'],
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

const ilovepdfConfig: CompetitorAlternativeConfig = {
  slug: 'ilovepdf-alternative',
  competitorName: 'iLovePDF',
  breadcrumbLabel: 'iLovePDF Alternative',
  badgeText: 'iLovePDF Free Alternative · Browser-Side Privacy',
  h1: 'Free iLovePDF Alternative With No File Limit',
  heroLead:
    'Built as an iLovePDF alternative without limit, Compixor AI runs PDF merge, split, compress, watermark, and AES-256 tools directly in your browser RAM—with no 15MB file size cap, zero uploads for core utilities, and no sign-up.',
  heroImage: {
    src: '/images/ilovepdf-alternative-og.webp',
    alt: 'Compixor AI free iLovePDF alternative with no file limit',
  },
  decisionSwitchHeading: 'Choose This iLovePDF Alternative No Upload Suite If:',
  decisionSwitchBullets: [
    'You handle confidential contracts, IDs, or bank statements and want browser-side privacy instead of uploading files to remote servers.',
    'You need PDF tools no file size limit constraints—run PDF merge split compress without upload or hitting free plan limits as listed on their site at time of writing.',
    'You want an iLovePDF alternative no signup workflow with zero watermarks, no ads, and no batch paywalls.',
  ],
  decisionStayHeading: 'Stick With iLovePDF If You Need:',
  decisionStayBullets: [
    'Multi-party e-signature workflows with audit trails and external signer email invitations.',
    'Direct two-way Google Drive or Dropbox cloud folder syncing inside the editor.',
    'Dedicated native iOS, Android, or Windows/macOS desktop apps for OS right-click menus.',
  ],
  comparisonHeading: 'iLovePDF vs Compixor: Side-by-Side Comparison',
  comparisonIntro:
    'iLovePDF is a popular cloud PDF suite, but its free plan limits as listed on their site at time of writing enforce file-size caps, batch restrictions, and server uploads. Here is how Compixor AI compares as an iLovePDF free alternative.',
  lastCheckedText: 'Competitor free plan limits as listed on their site at time of writing. Last checked: December 2026.',
  comparisonRows: [
    {
      feature: 'Processing Model',
      compixor:
        'Browser-side privacy: 9 core tools run 100% locally in browser RAM (WebAssembly / Canvas). AI OCR, PDF-to-Word, and Passport Photo AI use encrypted HTTPS APIs with immediate deletion.',
      competitor:
        'Cloud-first server upload for PDF tasks; files are transmitted to remote servers and deleted after a retention window.',
    },
    {
      feature: 'File Size & Task Limits',
      compixor:
        'No 15MB file size cap on local browser tools—bound only by your device RAM, with no daily task counter.',
      competitor:
        'Free plan limits as listed on their site at time of writing enforce per-tool file size caps (such as 15MB on select tools) and batch count limits.',
    },
    {
      feature: 'Account & Sign-Up',
      compixor: 'True iLovePDF alternative no signup experience—every tool runs without an account.',
      competitor: 'Single-file tasks work without login, while batch features and e-signatures prompt for an account.',
    },
    {
      feature: 'Ads & Watermarks',
      compixor: 'Zero output watermarks and zero banner ad clutter.',
      competitor: 'Ad-supported free interface with upgrade prompts on Premium tools.',
    },
    {
      feature: 'Compress, Merge & Split',
      compixor: 'PDF merge split compress without upload, plus Word Compressor, all free in browser RAM.',
      competitor: 'Included with free-tier file size and count caps; higher limits require Premium.',
    },
    {
      feature: 'Watermark & AES-256 Lock/Unlock',
      compixor: 'Local Add/Remove Watermark and browser-native AES-256 Protect & Unlock PDF.',
      competitor: 'Available via server upload; select advanced options require paid plans.',
    },
    {
      feature: 'OCR, Image-to-Word & PDF-to-Word',
      compixor: 'Dedicated encrypted-HTTPS Neural OCR (10+ languages) and editable DOCX conversion.',
      competitor: 'OCR and Office conversions are available, with OCR gated to Premium.',
      compixorHighlight: false,
    },
  ],
  toolsHeading: 'PDF Tools With No File Size Limit & Browser-Side Privacy',
  toolsIntro:
    'Open any of Compixor AI’s 12 tools below—9 run completely in your browser RAM with zero server upload, and 3 AI utilities run over encrypted HTTPS with immediate deletion.',
  whenToPickTitle: 'When to Pick iLovePDF Instead',
  whenToPickIntro:
    'Compixor AI is designed for fast, private single-session document and media tasks. iLovePDF remains a better fit if your workflow depends on cloud team features:',
  whenToPickPoints: [
    {
      title: 'Multi-Party e-Signatures',
      detail:
        'If you send legally tracked signature requests to external clients with signer order and email reminders, iLovePDF Sign is purpose-built for that.',
    },
    {
      title: 'Direct Cloud Storage Sync',
      detail:
        'If you routinely pull and save files directly from Google Drive or Dropbox without downloading to your device first, iLovePDF integrates natively.',
    },
    {
      title: 'Native Mobile & Desktop Apps',
      detail:
        'If you need an installable iOS/Android scanner app or a desktop binary for Windows/macOS right-click menus, iLovePDF offers native installers.',
    },
  ],
  faqHeading: 'iLovePDF Alternative FAQ',
  faqs: [
    {
      q: 'What makes Compixor AI an iLovePDF alternative without limit?',
      a: 'Compixor AI runs 9 core tools—including PDF Compressor, PDF Merge & Split, Watermark Add/Remove, and AES-256 Protect/Unlock—directly inside your browser RAM using WebAssembly. Because processing happens on your own device, there is no 15MB file size cap or daily task limit.',
    },
    {
      q: 'How does browser-side privacy work compared to iLovePDF?',
      a: 'For our 9 local tools, your PDFs and Word files never leave your device, giving you true browser-side privacy. Only our 3 specialized AI/biometric utilities (PDF to Word, Image to Word OCR, and Passport Photo AI background removal) send files over encrypted HTTPS to our backend API and delete them immediately after processing.',
    },
    {
      q: 'Can I do PDF merge, split, and compress without upload on Compixor AI?',
      a: 'Yes. PDF merge split compress without upload is one of Compixor AI’s core strengths—both PDF Compressor and PDF Merge & Split execute locally via WebAssembly and pdf-lib.',
    },
    {
      q: 'Is Compixor AI an iLovePDF alternative no signup users can run immediately?',
      a: 'Yes. You never have to create an account, verify an email, or enter payment details to download your processed files.',
    },
    {
      q: 'In iLovePDF vs Compixor, what extra tools does Compixor AI include?',
      a: 'Alongside PDF and Word utilities, Compixor AI includes a 300 DPI Biometric Passport Photo Maker, a no-crop WhatsApp/Instagram Full DP Maker, and a Vector SVG QR Code Generator.',
    },
  ],
  otherAlternative: {
    href: '/smallpdf-alternative',
    label: 'See Smallpdf Alternative',
    description: 'Comparing against Smallpdf’s free plan daily task cap? Read our Smallpdf vs Compixor breakdown.',
  },
};

export default function IlovepdfAlternativePage() {
  return <CompetitorAlternativePage config={ilovepdfConfig} />;
}
