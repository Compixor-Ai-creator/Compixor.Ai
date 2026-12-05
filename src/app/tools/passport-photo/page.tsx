import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ShieldCheck, Sparkles, ArrowRight, Printer, AlertTriangle } from 'lucide-react';
import PassportPhotoClient from './passport-photo-client';
import { standardPresets } from './presets';
import ToolSeoSection from '@/components/ToolSeoSection';
import ToolGuideLink from '@/components/ToolGuideLink';

// Metadata and schemas handled authoritatively in layout.tsx via seoConfig

export default function PassportPhotoPage() {
  const pakistanPreset = standardPresets.find((p) => p.id === 'pakistan-passport') || standardPresets[0];
  const otherCountryPresets = standardPresets.filter((p) => p.id !== 'pakistan-passport');

  return (
    <>
{/* Schemas injected cleanly in layout.tsx */}

      {/* Interactive Passport Studio Editor */}
      <PassportPhotoClient />

      {/* PART C — Visible SEO Content Section */}
      <section className="mt-16 pt-12 border-t border-zinc-200/80 dark:border-zinc-800/80 max-w-4xl mx-auto px-4 sm:px-6 space-y-12 pb-16">
        {/* C2: Intro Paragraph */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Overview
            </span>
          </div>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Make a passport size photo online in under a minute. Upload a portrait and our AI removes the background securely on our server. Your photo is sent securely to our server only to remove the background. We do not store it. Your edited photo stays in your browser until you download it or close the page. Choose your country&apos;s passport photo size, including Pakistan NADRA 35 × 45 mm, then pick a background colour such as white, off-white, light blue or sky blue. Use the positioning controls and biometric overlay guides to get the head size and eye line right. Download a single JPEG for online portals, or a print-ready sheet (A4, 3 per A4, A6 or A5) with cut marks.
          </p>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Our biometric passport photo size maker ensures compliance with official passport authority and visa guidelines. Whether you are submitting a digital application or printing at home, this passport size photo online maker gives you precision control over cropping, head height, and background specifications.
          </p>
          <p className="text-xs text-brand-600 dark:text-brand-400 font-medium pt-1">
            Need a detailed step-by-step tutorial?{' '}
            <Link
              href="/blog/passport-size-photo-maker-online-free"
              className="underline hover:text-brand-700 dark:hover:text-brand-300 font-semibold"
            >
              Read our passport photo guide
            </Link>
          </p>
        </div>

        {/* C3: How to make a passport size photo online */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
            How to make a passport size photo online
          </h2>
          <ol className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                1
              </span>
              <span>Upload your photo.</span>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                2
              </span>
              <span>Let the AI remove the background automatically.</span>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                3
              </span>
              <span>Choose your country size and a background colour.</span>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                4
              </span>
              <span>Adjust position, zoom and rotation, and switch on the biometric overlay guides.</span>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 font-black flex items-center justify-center text-xs shrink-0 mt-0.5">
                5
              </span>
              <span>Download the single photo (JPEG) or the print sheet.</span>
            </li>
          </ol>
        </div>

        {/* C4: Pakistan NADRA passport photo size */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🇵🇰</span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
              Pakistan NADRA passport photo size
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Size {pakistanPreset.widthMm} × {pakistanPreset.heightMm} mm ({pakistanPreset.widthPx} × {pakistanPreset.heightPx} px at 300 DPI). Head {pakistanPreset.biometricSpec.minHeadMm}-{pakistanPreset.biometricSpec.maxHeadMm} mm (70-80% of the photo height), eye line about {pakistanPreset.biometricSpec.eyeLinePercent}% from the top. Recommended backgrounds in this tool: White, Off-White, Light Blue, Sky Blue.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60">
              <span className="text-zinc-500 dark:text-zinc-400 block text-[11px]">Dimensions</span>
              <span className="font-bold text-zinc-900 dark:text-white font-mono">35 × 45 mm</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60">
              <span className="text-zinc-500 dark:text-zinc-400 block text-[11px]">Resolution</span>
              <span className="font-bold text-zinc-900 dark:text-white font-mono">300 DPI</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60">
              <span className="text-zinc-500 dark:text-zinc-400 block text-[11px]">Head Height</span>
              <span className="font-bold text-zinc-900 dark:text-white font-mono">32–36 mm</span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60">
              <span className="text-zinc-500 dark:text-zinc-400 block text-[11px]">Accepted Colors</span>
              <span className="font-bold text-zinc-900 dark:text-white">White, Light Blue</span>
            </div>
          </div>
        </div>

        {/* C5: Official Passport Photo Size by Country & Requirements Matrix */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Biometric Dimension Guide
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
              Passport Photo Size by Country (Requirements Matrix)
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Official physical millimeter dimensions, inch equivalents, 300/600 DPI digital pixel counts, approved backgrounds, and biometric head positioning rules for all 9 built-in country presets.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs sm:text-sm min-w-[720px]">
              <thead className="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold">
                <tr>
                  <th className="py-3.5 px-4">Country &amp; Flag</th>
                  <th className="py-3.5 px-4">Document Type</th>
                  <th className="py-3.5 px-4">Physical Size (mm &amp; in)</th>
                  <th className="py-3.5 px-4">Digital Pixels (300 / 600 DPI)</th>
                  <th className="py-3.5 px-4">Background</th>
                  <th className="py-3.5 px-4">Biometric Head Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
                {standardPresets.map((preset) => {
                  const widthInches = (preset.widthMm / 25.4).toFixed(2);
                  const heightInches = (preset.heightMm / 25.4).toFixed(2);
                  const px600W = preset.widthPx * 2;
                  const px600H = preset.heightPx * 2;
                  const bgLabel = preset.id === 'philippines-passport' 
                    ? 'Royal Blue' 
                    : preset.id === 'pakistan-passport' 
                    ? 'White / Light Blue' 
                    : preset.allowedBgColors.includes('#f1f5f9') 
                    ? 'White / Light Grey' 
                    : 'Solid White';

                  return (
                    <tr key={preset.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40 transition">
                      <td className="py-3.5 px-4 font-semibold text-zinc-900 dark:text-white">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{preset.flag}</span>
                          <span>{preset.country}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium">{preset.name}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-brand-600 dark:text-brand-400 whitespace-nowrap">
                        {preset.widthMm} × {preset.heightMm} mm
                        <span className="block text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
                          {widthInches}&quot; × {heightInches}&quot;
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-200">{preset.widthPx} × {preset.heightPx}</span> (300 DPI)
                        <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">{px600W} × {px600H} (600 DPI)</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60 whitespace-nowrap">
                          {bgLabel}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400">
                        {preset.biometricSpec.specSummary}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* C5.5: Official Biometric Do's and Don'ts */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
              Official Passport Photo Do&apos;s and Don&apos;ts
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Follow these international ICAO 9303 standards to guarantee your photo passes embassy and digital portal automated biometric checks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* DO's */}
            <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-500/30 space-y-3.5">
              <h3 className="font-bold text-sm sm:text-base text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                What You Must Do (Do&apos;s)
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-200/90">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>Neutral Facial Expression:</strong> Keep both eyes open, mouth closed, and look directly at camera lens without tilting.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>Balanced Ambient Lighting:</strong> Ensure even light across both cheeks without harsh shadows on face or background.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>High-Contrast Plain Clothing:</strong> Wear dark or colored shirts that stand out against the white or blue background.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>Visible Facial Outlines:</strong> Keep hair tucked behind ears so both cheeks, jawline, and forehead remain visible.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>100% Print Scaling:</strong> Always select &quot;Actual size&quot; or &quot;100% scale&quot; when printing sheets to preserve millimeter accuracy.</span>
                </li>
              </ul>
            </div>

            {/* DON'Ts */}
            <div className="p-5 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-500/30 space-y-3.5">
              <h3 className="font-bold text-sm sm:text-base text-rose-800 dark:text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                What to Avoid (Don&apos;ts)
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-rose-900/90 dark:text-rose-200/90">
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0 mt-0.5">✗</span>
                  <span><strong>No Smiling or Frowning:</strong> Never show teeth, squint, or raise eyebrows; facial recognition algorithms require neutral muscles.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0 mt-0.5">✗</span>
                  <span><strong>No Eyeglasses with Reflections:</strong> Avoid flash reflections, dark tinted lenses, or heavy frames that obscure the eyes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0 mt-0.5">✗</span>
                  <span><strong>No Camouflage or Uniforms:</strong> Do not wear official military or law enforcement attire, or pure white tops that blend into the wall.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0 mt-0.5">✗</span>
                  <span><strong>No Retouching or Filters:</strong> Embassies reject photos modified with skin smoothing, face-slimming, or social media filters.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold shrink-0 mt-0.5">✗</span>
                  <span><strong>No &quot;Fit to Page&quot; Printing:</strong> Avoid printer software scaling down your sheet, as this distorts the legal 35×45 or 51×51 mm dimensions.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* C6: Features */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
            Features
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>AI background removal</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Background colours</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Biometric positioning &amp; zoom controls</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Position / zoom / rotate / mirror</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Biometric overlay guides</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Soften edges / trim edge fringe / remove colour halo</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Single JPEG download with file-size limiter</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Print sheets (A4, 3 per A4, A6 2 photos, A5 6 photos, custom) with cut marks</span>
            </li>
            <li className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/40 col-span-1 sm:col-span-2">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Secure background removal (photo not stored on our servers)</span>
            </li>
          </ul>
        </div>

        {/* C7: Tips for a better passport photo */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
            Tips for a better passport photo
          </h2>
          <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-2.5">
              <span className="text-brand-500 font-bold shrink-0 mt-0.5">•</span>
              <span><strong>Remove colour halo:</strong> turn this on if you see a thin light or dark outline around the hair or shoulders.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-brand-500 font-bold shrink-0 mt-0.5">•</span>
              <span><strong>Soften edges:</strong> smooths hair, neck and shoulder edges so they look natural. Increase it a little if the edges look sharp.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-brand-500 font-bold shrink-0 mt-0.5">•</span>
              <span><strong>Trim edge fringe:</strong> removes the thin coloured rim left from the old background. Increase it slightly if you still see a rim.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-brand-500 font-bold shrink-0 mt-0.5">•</span>
              <span>For the cleanest cut, use a plain, well-lit photo facing the camera.</span>
            </li>
          </ul>
        </div>

        {/* ── How Passport Photo Prints Are Made at a Studio and at Home ── */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20 mb-2">
              <Printer className="w-3.5 h-3.5" />
              Printing &amp; Lab Guide
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
              How Passport Photo Prints Are Made at a Studio and at Home
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Avoid the most common reason for embassy rejections: incorrect physical scaling and paper distortion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700/50 space-y-3">
              <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center text-xs font-black">1</span>
                Studio Mini-Lab Workflow
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Commercial photo studios rarely print single passport photos. They arrange portraits onto standard photo paper sizes (such as A6 postcard or A5 sheets) at 300 DPI, print them on dye-sublimation or glossy inkjet printers, and cut along calibrated crop marks. Compixor gives you the exact same digital layout without paying studio markups.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700/50 space-y-3">
              <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center text-xs font-black">2</span>
                Home Printing: The 100% Scale Rule
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                When printing your downloaded JPEG or vector PDF at home, <strong>never use &quot;Fit to page&quot; or &quot;Shrink to fit&quot;</strong>. Doing so alters the physical millimeter dimensions of the photos, causing immediate rejection by visa officers. Always select <strong>&quot;Actual size&quot;</strong> or set page scaling to <strong>100%</strong> in your printer software.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-800 dark:text-amber-200 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Paper &amp; Finish Recommendation:</span> Use 200–250 GSM semi-gloss or satin photo paper. Matte paper is accepted for Pakistan NADRA, UK, and Schengen passports, while glossy or semi-gloss is standard for US Visas and Indian passports.
            </div>
          </div>
        </div>

                {/* Competitor Comparison Matrix */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-zinc-200/70 dark:border-zinc-800/60 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Transparent Technical Comparison
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-zinc-900 dark:text-white">
              Compixor vs. Alternative Passport Photo Makers
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              A factual comparison of privacy, pricing, Pakistan preset support, and 300 DPI print output quality.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
              <thead className="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold">
                <tr>
                  <th className="py-3.5 px-4">Feature / Capability</th>
                  <th className="py-3.5 px-4 text-brand-600 dark:text-brand-400 font-bold">Compixor AI</th>
                  <th className="py-3.5 px-4">PhotoAiD</th>
                  <th className="py-3.5 px-4">123PassportPhoto</th>
                  <th className="py-3.5 px-4">Cutout.pro</th>
                  <th className="py-3.5 px-4">Canva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Privacy Architecture</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">Photo Not Stored (Secure Server)</td>
                  <td className="py-3.5 px-4 text-rose-500">No (Cloud Server)</td>
                  <td className="py-3.5 px-4 text-rose-500">No (Server Upload)</td>
                  <td className="py-3.5 px-4 text-rose-500">No (Server Stored)</td>
                  <td className="py-3.5 px-4 text-rose-500">No (Cloud Server)</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Pricing &amp; Usage Limits</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">100% Free Forever, Unlimited</td>
                  <td className="py-3.5 px-4 text-zinc-500">$10–$15 per download</td>
                  <td className="py-3.5 px-4 text-zinc-500">Ad-Supported Free</td>
                  <td className="py-3.5 px-4 text-zinc-500">Paid Credits System</td>
                  <td className="py-3.5 px-4 text-zinc-500">Freemium ($13/mo)</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Account / Signup Required</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">None (Instant Use)</td>
                  <td className="py-3.5 px-4 text-rose-500">Mandatory Email</td>
                  <td className="py-3.5 px-4 text-zinc-500">None</td>
                  <td className="py-3.5 px-4 text-rose-500">Mandatory Account</td>
                  <td className="py-3.5 px-4 text-rose-500">Mandatory Account</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Pakistan NADRA 35×45mm Preset</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">Yes (Calibrated Biometric)</td>
                  <td className="py-3.5 px-4 text-zinc-500">Generic 35×45 mm</td>
                  <td className="py-3.5 px-4 text-zinc-500">Basic Manual Crop</td>
                  <td className="py-3.5 px-4 text-zinc-500">Generic Preset</td>
                  <td className="py-3.5 px-4 text-rose-500">No (Manual Canvas)</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">300 DPI Print Sheets (A4, A5, A6)</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">Yes (With Crop Marks)</td>
                  <td className="py-3.5 px-4 text-zinc-500">Locked Behind Paywall</td>
                  <td className="py-3.5 px-4 text-zinc-500">Single Sheet Only</td>
                  <td className="py-3.5 px-4 text-zinc-500">Paid Tier Only</td>
                  <td className="py-3.5 px-4 text-rose-500">No Biometric Layout</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Portal File-Size Limiter (&lt;50KB)</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">Yes (PAK-ID / NADRA Ready)</td>
                  <td className="py-3.5 px-4 text-rose-500">No Limiter</td>
                  <td className="py-3.5 px-4 text-rose-500">No Limiter</td>
                  <td className="py-3.5 px-4 text-rose-500">No Limiter</td>
                  <td className="py-3.5 px-4 text-rose-500">No Limiter</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Biometric Head Overlay Guides</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">Yes (70–80% Ratio)</td>
                  <td className="py-3.5 px-4 text-zinc-500">Automated Black Box</td>
                  <td className="py-3.5 px-4 text-zinc-500">Basic Grid</td>
                  <td className="py-3.5 px-4 text-zinc-500">Auto Crop Only</td>
                  <td className="py-3.5 px-4 text-rose-500">None</td>
                </tr>
                <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4 font-semibold">Watermarks Added</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">Never (100% Clean)</td>
                  <td className="py-3.5 px-4 text-rose-500">Watermarked on Free</td>
                  <td className="py-3.5 px-4 text-rose-500">Watermark / Ad Banner</td>
                  <td className="py-3.5 px-4 text-rose-500">Low-Res on Free</td>
                  <td className="py-3.5 px-4 text-zinc-500">Watermark on Pro Assets</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <strong className="text-zinc-900 dark:text-white font-semibold block mb-1">Our Editorial Take:</strong>
            Commercial tools like PhotoAiD charge substantial fees ($10 to $15) for single photo downloads and require cloud uploads of sensitive biometric face portraits. Free web alternatives such as 123PassportPhoto or idphoto4you are heavily cluttered with third-party advertising, enforce watermarks, and lack critical Pakistani portal compliance features such as under-50KB file compression and NADRA-approved light blue background presets. Compixor gives you the best of all worlds: zero signups, zero watermarks, photo not stored on our servers privacy, official 35×45 mm biometric alignment, and ready-to-print 300 DPI multi-photo sheets.
          </div>
        </div>

        {/* Previous Rich SEO Section & FAQs */}
        <ToolSeoSection toolSlug="passport-photo" />
        <ToolGuideLink toolHref="/tools/passport-photo" />
      </section>
    </>
  );
}
