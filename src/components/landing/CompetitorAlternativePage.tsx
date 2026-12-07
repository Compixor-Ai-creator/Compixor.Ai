import React from 'react';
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
  Sparkles,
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
  h1Prefix: string;
  h1Highlight: string;
  heroLead: string;
  decisionSwitchBullets: string[];
  decisionStayBullets: string[];
  comparisonIntro: string;
  comparisonRows: ComparisonRow[];
  whenToPickTitle: string;
  whenToPickIntro: string;
  whenToPickPoints: { title: string; detail: string }[];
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
          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400"
        >
          <Link
            href="/"
            className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-zinc-900 dark:text-zinc-100 font-medium">
            {config.breadcrumbLabel}
          </span>
        </nav>

        {/* 1. Hero Section */}
        <header className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-700 dark:text-brand-300 border border-brand-500/20">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{config.badgeText}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
            {config.h1Prefix}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-purple-600 to-emerald-600 dark:from-brand-400 dark:via-purple-400 dark:to-emerald-400">
              {config.h1Highlight}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            {config.heroLead}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#tools-grid"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-lg shadow-brand-600/20 transition-all"
            >
              <span>Explore All 12 Free Tools</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/tools/pdf-compressor"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/5 hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-900 dark:text-white font-semibold text-sm transition-all"
            >
              <span>Try PDF Compressor</span>
            </Link>
          </div>
        </header>

        {/* 2. 10-Second Decision Guide */}
        <section aria-labelledby="decision-heading" className="grid md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 sm:p-7 border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h2
                id="decision-heading"
                className="text-lg font-bold font-display text-zinc-900 dark:text-white"
              >
                Switch to Compixor AI if you want:
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              {config.decisionSwitchBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-7 border-zinc-200/80 dark:border-white/10 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold font-display text-zinc-900 dark:text-white">
                Stick with {config.competitorName} if you need:
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {config.decisionStayBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <ChevronRight className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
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
              Compixor AI vs {config.competitorName}: Side-by-Side Comparison
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {config.comparisonIntro}
            </p>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200/80 dark:border-white/10 bg-zinc-50/80 dark:bg-white/[0.03]">
                    <th className="py-4 px-5 font-bold font-display text-zinc-900 dark:text-white w-1/4">
                      Feature
                    </th>
                    <th className="py-4 px-5 font-bold font-display text-brand-700 dark:text-brand-300 w-[37.5%]">
                      Compixor AI
                    </th>
                    <th className="py-4 px-5 font-bold font-display text-zinc-700 dark:text-zinc-300 w-[37.5%]">
                      {config.competitorName}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/60 dark:divide-white/[0.06]">
                  {config.comparisonRows.map((row) => (
                    <tr
                      key={row.feature}
                      className="hover:bg-zinc-50/60 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-4 px-5 font-semibold text-zinc-900 dark:text-zinc-100 align-top">
                        {row.feature}
                      </td>
                      <td className="py-4 px-5 text-zinc-700 dark:text-zinc-200 align-top">
                        <div className="flex items-start gap-2">
                          {row.compixorHighlight !== false ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Cpu className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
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

            <div className="px-5 py-3.5 bg-zinc-50/90 dark:bg-white/[0.02] border-t border-zinc-200/70 dark:border-white/10 text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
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
              Try Compixor AI Tools Directly — No Sign-Up Required
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Every tool below opens directly in your browser with no account wall, no watermarks, and no daily task counter.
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
                  className="group glass-card rounded-2xl p-5 border border-zinc-200/80 dark:border-white/10 hover:border-brand-500/40 dark:hover:border-brand-400/40 transition-all flex flex-col justify-between gap-4"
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
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                            : 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20'
                        }`}
                      >
                        {isLocal ? '100% Local RAM' : 'Encrypted HTTPS'}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold font-display text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-brand-600 dark:text-brand-400 pt-1">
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
          className="glass-card rounded-2xl p-6 sm:p-8 border border-zinc-200/80 dark:border-white/10 space-y-5"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Honest Trade-Offs</span>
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
                className="rounded-xl p-4 bg-zinc-50/80 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] space-y-1.5"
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
            <HelpCircle className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-bold font-display text-zinc-900 dark:text-white"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {config.faqs.map((faq) => (
              <div
                key={faq.q}
                className="glass-card rounded-2xl p-5 sm:p-6 border border-zinc-200/80 dark:border-white/10 space-y-2"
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
        <aside className="glass-card rounded-2xl p-6 border border-brand-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Compare More PDF Toolkits
            </div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
              {config.otherAlternative.description}
            </p>
          </div>
          <Link
            href={config.otherAlternative.href}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600/10 hover:bg-brand-600/20 text-brand-700 dark:text-brand-300 font-semibold text-sm shrink-0 transition-colors"
          >
            <span>{config.otherAlternative.label}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
