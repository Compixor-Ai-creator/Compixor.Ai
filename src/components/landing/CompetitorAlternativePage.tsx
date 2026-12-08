import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  ExternalLink,
  HelpCircle,
  Lock,
  Scale,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { tools } from '@/data/tools';
import { SITE_URL } from '@/lib/config';
import { BreadcrumbJsonLd, FaqJsonLd, type FaqItem } from '@/components/JsonLd';

export interface ComparisonRow {
  feature: string;
  compixor: string;
  competitor: string;
  compixorHighlight?: boolean;
}

export interface CompetitorAlternativeConfig {
  slug: 'ilovepdf-alternative' | 'smallpdf-alternative';
  competitorName: string;
  breadcrumbLabel: string;
  badgeText: string;
  h1: string;
  heroLead: string;
  heroImage?: {
    src: string;
    alt: string;
  };
  decisionSwitchHeading: string;
  decisionSwitchBullets: string[];
  decisionStayHeading: string;
  decisionStayBullets: string[];
  comparisonHeading: string;
  comparisonIntro: string;
  lastCheckedText: string;
  comparisonRows: ComparisonRow[];
  toolsHeading: string;
  toolsIntro: string;
  whenToPickTitle: string;
  whenToPickIntro: string;
  whenToPickPoints: { title: string; detail: string }[];
  faqHeading: string;
  faqs: FaqItem[];
  otherAlternative: {
    href: string;
    label: string;
    description: string;
  };
}

export default function CompetitorAlternativePage({
  config,
}: {
  config: CompetitorAlternativeConfig;
}) {
  const pageUrl = `${SITE_URL}/${config.slug}`;

  return (
    <div className="relative pt-24 pb-20 overflow-x-clip">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: SITE_URL },
          { name: config.breadcrumbLabel, url: pageUrl },
        ]}
      />
      <FaqJsonLd faqs={config.faqs} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400"
        >
          <Link
            href="/"
            className="hover:text-[#6D28D9] dark:hover:text-purple-300 transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-zinc-900 dark:text-white font-medium">
            {config.breadcrumbLabel}
          </span>
        </nav>

        {/* 1. Hero Section */}
        <header className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#6D28D9]/10 text-[#6D28D9] dark:text-purple-300 border border-[#6D28D9]/25">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6D28D9] dark:text-purple-300" />
            <span>{config.badgeText}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
            {config.h1}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            {config.heroLead}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#tools-grid"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-semibold text-sm transition-colors"
            >
              <span>Explore All 12 Free Tools</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/tools/pdf-compressor"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111827] hover:border-[#6D28D9] dark:hover:border-[#6D28D9] text-zinc-900 dark:text-white font-semibold text-sm transition-colors"
            >
              <span>Try PDF Compressor</span>
            </Link>
          </div>
        </header>

        {config.heroImage && (
          <div className="max-w-4xl mx-auto !mt-10 mb-10 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <Image
              src={config.heroImage.src}
              alt={config.heroImage.alt}
              width={1200}
              height={630}
              priority
              sizes="(min-width: 1024px) 960px, 100vw"
              className="w-full h-auto block"
            />
          </div>
        )}

        {/* 2. 10-Second Decision Guide */}
        <section aria-labelledby="decision-heading" className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#111827] border border-[#6D28D9]/30 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#6D28D9]/10 text-[#6D28D9] dark:text-purple-300 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h2
                id="decision-heading"
                className="text-lg font-bold font-display text-zinc-900 dark:text-white"
              >
                {config.decisionSwitchHeading}
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              {config.decisionSwitchBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6D28D9] dark:text-purple-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#111827] border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold font-display text-zinc-900 dark:text-white">
                {config.decisionStayHeading}
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {config.decisionStayBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <ChevronRight className="w-4 h-4 text-[#6D28D9] dark:text-purple-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Side-by-Side Comparison Table */}
        <section aria-labelledby="comparison-heading" className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2
              id="comparison-heading"
              className="text-2xl sm:text-3xl font-bold font-display text-zinc-900 dark:text-white"
            >
              {config.comparisonHeading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {config.comparisonIntro}
            </p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {config.lastCheckedText}
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#111827] border border-zinc-200 dark:border-zinc-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
                    <th className="py-4 px-5 font-bold font-display text-zinc-900 dark:text-white w-1/4">
                      Feature
                    </th>
                    <th className="py-4 px-5 font-bold font-display text-[#6D28D9] dark:text-purple-300 w-[37.5%]">
                      Compixor AI
                    </th>
                    <th className="py-4 px-5 font-bold font-display text-zinc-700 dark:text-zinc-300 w-[37.5%]">
                      {config.competitorName}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {config.comparisonRows.map((row) => (
                    <tr
                      key={row.feature}
                      className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                    >
                      <td className="py-4 px-5 font-semibold text-zinc-900 dark:text-white align-top">
                        {row.feature}
                      </td>
                      <td className="py-4 px-5 text-zinc-700 dark:text-zinc-200 align-top">
                        <div className="flex items-start gap-2">
                          {row.compixorHighlight !== false ? (
                            <CheckCircle2 className="w-4 h-4 text-[#6D28D9] dark:text-purple-300 shrink-0 mt-0.5" />
                          ) : (
                            <Cpu className="w-4 h-4 text-[#6D28D9] dark:text-purple-300 shrink-0 mt-0.5" />
                          )}
                          <span>{row.compixor}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-zinc-600 dark:text-zinc-400 align-top">
                        <div className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                          <span>{row.competitor}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3.5 bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#6D28D9] dark:text-purple-300 shrink-0 mt-0.5" />
              <span>
                <strong>Architecture Transparency:</strong> 9 core utilities (PDF Compress, Merge &amp; Split, Add/Remove Watermark, AES-256 Protect/Unlock, Word Compressor, Full DP Maker, QR Generator) run 100% locally in your browser RAM with zero uploads. Three AI/biometric utilities (PDF to Word, Image to Word OCR, and Passport Photo AI background removal) process files over encrypted HTTPS on dedicated backend APIs with immediate deletion after download.
              </span>
            </div>
          </div>
        </section>

        {/* 4. Direct Tool Grid */}
        <section id="tools-grid" aria-labelledby="tools-heading" className="space-y-6 scroll-mt-24">
          <div className="max-w-3xl space-y-2">
            <h2
              id="tools-heading"
              className="text-2xl sm:text-3xl font-bold font-display text-zinc-900 dark:text-white"
            >
              {config.toolsHeading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {config.toolsIntro}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isLocal = tool.processing === 'local';
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="group rounded-2xl p-5 bg-white dark:bg-[#111827] border border-zinc-200 dark:border-zinc-800 hover:border-[#6D28D9] dark:hover:border-[#6D28D9] transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shadow-sm`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          isLocal
                            ? 'bg-[#6D28D9]/10 text-[#6D28D9] dark:text-purple-300 border-[#6D28D9]/25'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                        }`}
                      >
                        {isLocal ? '100% Local RAM' : 'Encrypted HTTPS'}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold font-display text-zinc-900 dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-purple-300 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-[#6D28D9] dark:text-purple-300 pt-1">
                    <span>Open {tool.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 5. Honest Editorial Section: When to Pick Competitor Instead */}
        <section
          aria-labelledby="when-competitor-heading"
          className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#111827] border border-zinc-200 dark:border-zinc-800 space-y-5"
        >
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              Honest Trade-Offs
            </div>
            <h2
              id="when-competitor-heading"
              className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white"
            >
              {config.whenToPickTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {config.whenToPickIntro}
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {config.whenToPickPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-xl p-4 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  {point.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FAQs */}
        <section aria-labelledby="faq-heading" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-[#6D28D9] dark:text-purple-300" />
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-bold font-display text-zinc-900 dark:text-white"
            >
              {config.faqHeading}
            </h2>
          </div>

          <div className="space-y-4">
            {config.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#111827] border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <h3 className="text-base font-bold font-display text-zinc-900 dark:text-white">
                  {faq.q}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Link to Other Alternative Page */}
        <aside className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-[#6D28D9]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              Compare More PDF Toolkits
            </div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
              {config.otherAlternative.description}
            </p>
          </div>
          <Link
            href={config.otherAlternative.href}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-semibold text-sm shrink-0 transition-colors"
          >
            <span>{config.otherAlternative.label}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
