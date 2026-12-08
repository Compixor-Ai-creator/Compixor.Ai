'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, ShieldCheck, MessageSquarePlus } from 'lucide-react';
import { SITE_URL, SITE_SHARE_TEXT, CONTACT_EMAIL, getShareUrls } from '@/lib/config';
import {
  LinkedInIcon,
  TwitterXIcon,
  WhatsAppIcon,
  FacebookIcon,
  GitHubIcon,
} from '@/components/SocialIcons';

const GROUPS = [
  {
    title: 'PDF Tools',
    items: [
      { label: 'Compress PDF',     href: '/tools/pdf-compressor' },
      { label: 'Merge & Split',    href: '/tools/pdf-organizer' },
      { label: 'Add Watermark',    href: '/tools/add-watermark' },
      { label: 'Remove Watermark', href: '/tools/remove-watermark' },
      { label: 'Protect PDF',      href: '/tools/protect-pdf' },
      { label: 'Unlock PDF',       href: '/tools/unlock-pdf' },
    ],
  },
  {
    title: 'Word Tools',
    items: [
      { label: 'PDF to Word',   href: '/tools/pdf-to-word' },
      { label: 'Image to Word', href: '/tools/img-to-word' },
      { label: 'Word Compress', href: '/tools/word-compressor' },
    ],
  },
  {
    title: 'Image Studio',
    items: [
      { label: 'Passport Photo', href: '/tools/passport-photo' },
      { label: 'Full DP Maker',  href: '/tools/full-dp-maker' },
      { label: 'QR Generator',   href: '/tools/qr-generator' },
    ],
  },
];

export default function Footer() {
  const shareUrls = getShareUrls(SITE_URL, SITE_SHARE_TEXT);

  return (
    <footer className="relative mt-24 border-t border-black/[0.06] dark:border-white/[0.06] bg-zinc-50/50 dark:bg-[#0B0F1A]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_repeat(5,minmax(0,1fr))] gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-600/10 dark:bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                <Image src="/brand/logo-c.png" alt="Compixor AI Logo" width={20} height={20} />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-zinc-900 dark:text-white">
                COMPIXOR
                <span className="text-purple-600 dark:text-purple-400">.AI</span>
              </span>
            </Link>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              Professional-grade document and media tools engineered for privacy and speed.
              Most tools run 100% locally in your browser with zero file uploads.
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-xs font-semibold border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              All Systems Operational
            </div>
            {/* Copyright & Architecture Note */}
            <div className="pt-2 space-y-1">
              <div className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Compixor AI. <span className="hidden">Architecture by <span className="font-semibold text-zinc-700 dark:text-zinc-300">Haroon Ali</span>. </span>Compixor AI Digital Studio • Global Cloud Services.
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Browser-First Privacy Architecture
              </div>
            </div>

            {/* Privacy-First card */}
            <div className="pt-4 space-y-4 max-w-sm">
              <div className="glass-card p-4 rounded-2xl space-y-2 border-emerald-500/20">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <ShieldCheck className="w-4 h-4" />
                  Privacy-First Architecture
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                  9 tools run locally on your device with zero uploads. Specialized utilities are sent over encrypted HTTPS to our server for processing.
                </div>
              </div>
            </div>
          </div>

          {/* PDF Tools Column */}
          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4 font-display">
              {GROUPS[0].title}
            </div>
            <ul className="space-y-3">
              {GROUPS[0].items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Word Tools & Image Studio Spanning Container */}
          <div className="col-span-2 lg:col-span-2">
            <div className="grid grid-cols-2 gap-8 lg:gap-10">
              {GROUPS.slice(1).map((group) => (
                <div key={group.title}>
                  <div className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4 font-display">
                    {group.title}
                  </div>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Moved Social, Open Source & Dang Badge Blocks */}
            <div className="mt-8 lg:mt-9 space-y-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-9 lg:flex-wrap">
                {/* Share Compixor */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Share Compixor</div>
                  <div className="flex items-center gap-2.5 flex-wrap overflow-visible">
                    <a
                      href={shareUrls.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Share on LinkedIn"
                      className="social-btn"
                      style={{ '--glow': '#0A66C2' } as React.CSSProperties}
                    >
                      <LinkedInIcon className="w-[18px] h-[18px]" />
                    </a>
                    <a
                      href={shareUrls.x}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Share on X"
                      className="social-btn social-btn-x"
                    >
                      <TwitterXIcon className="w-[18px] h-[18px]" />
                    </a>
                    <a
                      href={shareUrls.whatsApp}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Share on WhatsApp"
                      className="social-btn"
                      style={{ '--glow': '#25D366' } as React.CSSProperties}
                    >
                      <WhatsAppIcon className="w-[18px] h-[18px]" />
                    </a>
                    <a
                      href={shareUrls.facebook}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Share on Facebook"
                      className="social-btn"
                      style={{ '--glow': '#1877F2' } as React.CSSProperties}
                    >
                      <FacebookIcon className="w-[18px] h-[18px]" />
                    </a>
                  </div>
                </div>

                {/* Official Open Source Link */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Open Source</div>
                  <div className="flex items-center gap-3 overflow-visible">
                    <a
                      href="https://github.com/Compixor-Ai-creator"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source on GitHub"
                      className="social-btn"
                      style={{ '--glow': '#8b5cf6' } as React.CSSProperties}
                    >
                      <GitHubIcon className="w-[18px] h-[18px]" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Dang.ai Verified Badge */}
              <div className="relative z-20">
                <div className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-3 font-display">
                  ALSO VISIT
                </div>
                <a
                  href="https://dang.ai"
                  target="_blank"
                  rel="dofollow noopener"
                  className="inline-block no-underline"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://assets.dang.ai/badges/dang-verified-dark.png"
                    alt="Verified on DANG!"
                    width={260}
                    height={94}
                    className="block h-9 sm:h-10 w-auto max-w-full border-0 outline-none"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Company & Help Column */}
          <div className="space-y-6">
            <div>
              <div className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4 font-display">
                Company
              </div>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/about"
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    Blogs &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4 font-display">
                Help
              </div>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=Feature%20Request%20-%20Compixor%20AI&body=Describe%20the%20tool%20or%20feature%20you%20would%20like%20to%20see%3A`}
                    onClick={(e) => {
                      if (typeof window !== 'undefined') {
                        e.preventDefault();
                        window.dispatchEvent(
                          new CustomEvent('compixor:open-feedback', { detail: { category: 'request' } })
                        );
                      }
                    }}
                    className="py-1 text-sm text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-1.5 min-h-[36px]"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    <span>Request a Tool</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=General%20Feedback%20-%20Compixor%20AI&body=Your%20feedback%20or%20suggestions%3A`}
                    onClick={(e) => {
                      if (typeof window !== 'undefined') {
                        e.preventDefault();
                        window.dispatchEvent(
                          new CustomEvent('compixor:open-feedback', { detail: { category: 'feedback' } })
                        );
                      }
                    }}
                    className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                  >
                    Give Feedback
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Compare Column */}
          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-4 font-display">
              Compare
            </div>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/ilovepdf-alternative"
                  className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                >
                  iLovePDF Alternative
                </Link>
              </li>
              <li>
                <Link
                  href="/smallpdf-alternative"
                  className="py-1 text-sm text-[#52525b] dark:text-zinc-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors inline-flex items-center min-h-[36px]"
                >
                  Smallpdf Alternative
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Architectural SVG Watermark */}
        <div className="footer-watermark pt-12 pb-20 pointer-events-none select-none overflow-visible" aria-hidden="true">
          <svg viewBox="0 0 1000 150" preserveAspectRatio="xMidYMid meet" className="block w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wmFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.07" className="stop-bottom" />
              </linearGradient>
            </defs>
            <text
              x="500"
              y="125"
              textAnchor="middle"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="800"
              fontSize="150"
              letterSpacing="-4"
              textLength={960}
              lengthAdjust="spacingAndGlyphs"
              fill="url(#wmFade)"
            >COMPIXOR AI</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
