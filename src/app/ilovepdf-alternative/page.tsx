export const dynamic = 'force-static';

import React from 'react';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { OG_IMAGE_URL } from '@/lib/seo-config';
import CompetitorAlternativePage, {
  type CompetitorAlternativeConfig,
} from '@/components/landing/CompetitorAlternativePage';

const PAGE_URL = `${SITE_URL}/ilovepdf-alternative`;
const PAGE_TITLE = 'Best Free iLovePDF Alternative (No Upload, No Sign-Up) | Compixor AI';
const PAGE_DESCRIPTION =
  'Looking for a free iLovePDF alternative without server uploads or daily task limits? Compixor AI runs 9 core PDF, Word, and media tools locally in your browser RAM with zero sign-up.';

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
        alt: 'Compixor AI — Free iLovePDF Alternative',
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

const ilovepdfConfig: CompetitorAlternativeConfig = {
  slug: 'ilovepdf-alternative',
  competitorName: 'iLovePDF',
  breadcrumbLabel: 'iLovePDF Alternative',
  badgeText: 'Zero-Upload Browser Toolkit · No Account Needed',
  h1Prefix: 'Best Free',
  h1Highlight: 'iLovePDF Alternative',
  heroLead:
    'Process sensitive PDFs, Word documents, and images directly inside your browser RAM using WebAssembly—with zero server uploads for core tools, no daily file caps, and no account required.',
  decisionSwitchBullets: [
    'You handle confidential contracts, IDs, or bank statements and do not want PDFs uploaded to third-party servers.',
    'You want unlimited free compression, merging, splitting, watermarking, and AES-256 locking without hitting batch or task paywalls.',
    'You prefer a clean, ad-free workspace with zero forced sign-ups or download wait queues.',
  ],
  decisionStayBullets: [
    'You need multi-party e-signature workflows with audit trails and signer email invitations.',
    'You rely on direct two-way Google Drive or Dropbox cloud folder syncing inside the editor.',
    'You want dedicated native iOS, Android, or Windows/Mac desktop apps for offline OS file-menu integration.',
  ],
  comparisonIntro:
    'iLovePDF is a capable cloud suite, but every free task uploads your file to remote servers and enforces batch/premium gates. Here is how Compixor AI compares on privacy, limits, and everyday tools.',
  comparisonRows: [
    {
      feature: 'Processing Model',
      compixor:
        '9 core tools run 100% locally in browser RAM (WebAssembly / Canvas). AI OCR, PDF-to-Word, and Passport Photo AI use encrypted HTTPS APIs with immediate deletion.',
      competitor:
        'Cloud-first server upload for PDF processing; files are transmitted to remote servers and deleted after a retention window.',
    },
    {
      feature: 'Free Daily Limits',
      compixor: 'No daily task cap or forced cooldown timer on browser tools.',
      competitor: 'Strict file count, batch size, and feature caps on the free tier; Premium required for heavy batching.',
    },
    {
      feature: 'Account & Sign-Up',
      compixor: 'No sign-up or email required to run any tool or download outputs.',
      competitor: 'Free tasks work without login for single files, but batch workflows and signatures prompt for an account.',
    },
    {
      feature: 'Ads & Watermarks',
      compixor: 'Zero output watermarks and zero banner ad clutter.',
      competitor: 'Ad-supported free interface with upgrade prompts across locked features.',
    },
    {
      feature: 'Compress, Merge & Split',
      compixor: 'Included free and local in RAM (PDF Compressor, PDF Merge & Split, Word Compressor).',
      competitor: 'Included with free-tier file and size limits; batch compression gated behind Premium.',
    },
    {
      feature: 'Watermark & AES-256 Lock/Unlock',
      compixor: 'Local Add/Remove Watermark and browser-native AES-256 Protect & Unlock PDF.',
      competitor: 'Available via server upload; some advanced protection/redaction options require paid plans.',
    },
    {
      feature: 'OCR, Image-to-Word & PDF-to-Word',
      compixor: 'Dedicated encrypted-HTTPS Neural OCR (10+ languages) and editable DOCX conversion.',
      competitor: 'OCR and Office conversions are available, with OCR gated to Premium.',
      compixorHighlight: false,
    },
  ],
  whenToPickTitle: 'When to Pick iLovePDF Instead',
  whenToPickIntro:
    'Compixor AI is built for fast, private single-session document and media tasks. iLovePDF remains a better fit if your workflow depends on cloud team features:',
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
  faqs: [
    {
      q: 'Is Compixor AI really free compared to iLovePDF?',
      a: 'Yes. All 12 tools on Compixor AI are free to use with no subscription tiers, no watermarks on exported files, and no sign-up forms.',
    },
    {
      q: 'Do my PDF files get uploaded to a server like on iLovePDF?',
      a: 'For 9 core tools—including PDF Compressor, PDF Merge & Split, Add/Remove Watermark, Protect/Unlock PDF, Word Compressor, Full DP Maker, and QR Generator—your files never leave your device and run locally in browser RAM. Only our 3 specialized AI/biometric tools (PDF to Word, Image to Word OCR, and Passport Photo AI background removal) send files over encrypted HTTPS to our backend API and delete them immediately after processing.',
    },
    {
      q: 'Can Compixor AI compress PDFs and merge pages without a daily limit?',
      a: 'Yes. Because compression, merging, and splitting run locally on your own device hardware via WebAssembly and pdf-lib, there is no server queue or daily task counter.',
    },
    {
      q: 'Does Compixor AI support OCR and PDF to Word like iLovePDF?',
      a: 'Yes. You can convert digital or scanned PDFs with our PDF to Word tool and extract editable text from JPG, PNG, or WEBP scans in 10+ languages using Image to Word Converter over encrypted HTTPS.',
    },
    {
      q: 'Which tools does Compixor AI include that iLovePDF does not?',
      a: 'Alongside PDF and Word utilities, Compixor AI includes a 300 DPI Biometric Passport Photo Maker, a no-crop WhatsApp/Instagram Full DP Maker, and a Vector SVG QR Code Generator.',
    },
  ],
  otherAlternative: {
    href: '/smallpdf-alternative',
    label: 'See Smallpdf Alternative',
    description: 'Comparing against Smallpdf’s 2-task daily limit? Read our Smallpdf vs Compixor AI breakdown.',
  },
};

export default function IlovepdfAlternativePage() {
  return <CompetitorAlternativePage config={ilovepdfConfig} />;
}
