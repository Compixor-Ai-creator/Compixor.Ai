# Phase 1: Keyword Integration Proposals (Tool Pages & Blog Posts)

> **Status:** PHASE 1 ONLY — Proposals written for review. No source files have been edited.

---

## Part 0: Capability Checks (Read-Only Evidence)

### (a) PDF Compressor — Target File Size vs. Quality Presets
- **Result:** **YES**, `/tools/pdf-compressor` supports **both** quality presets and a custom Target Maximum Size (KB) control:
  - **3 Quality Presets** (`src/app/tools/pdf-compressor/page.tsx:73-115`):
    - `balanced`: Balanced (`30–50%`, JPEG `0.65`)
    - `extreme`: Extreme / Portal Ready (`<100KB - 500KB`, `50–75%`, JPEG `0.38`)
    - `print`: High Quality / Print (`10–25%`, JPEG `0.90`)
  - **Target Maximum Size (KB)** (`src/app/tools/pdf-compressor/page.tsx:143-144, 734, 1250-1291`):
    - Checkbox `enableTargetSize` (default `false`), slider `targetSizeKB` (`min={50}`, `max={2000}`, `step={25}`, default `300`), and numeric input (`min={50}`, `max={5000}`).
- **Implication:** Target-size keywords (`to 100kb`, `to 200kb`, `to 500kb`) are **supported by the code** and proposed in a separate section below.

### (b) Passport Photo Maker — Export Options & KB Limit
- **Result:** **NO `20 KB` export option exists.**
  - **File-size limit options** (`src/app/tools/passport-photo/passport-photo-client.tsx:88-95`):
    - `uncompressed`: Original Quality (Max Resolution) (`maxBytes: 0`)
    - `500kb`: Under 500 KB
    - `240kb`: Under 240 KB (US State Dept / CEAC)
    - `100kb`: Under 100 KB (India OCI / UK Gov)
    - `50kb`: Under 50 KB (NADRA / Online Visa)
    - `30kb`: Under 30 KB *(smallest option)*
  - **Dimensions, DPI & Formats** (`src/app/tools/passport-photo/passport-photo-client.tsx:86, 296, 1883, 1953`):
    - Country millimeter presets (`presets.ts`) and custom dimensions at `300 DPI` default (`customDpi` state).
    - Single photo export in `JPEG` (or `PNG` when background is transparent / cutout tab).
    - Printable multi-photo sheets (`A4`, `3-per-a4`, `A6-2`, `A5-6`, `custom`) as image or vector `PDF` (`generateStudioPdf`).
- **Implication:** `"to 20kb"`, `"passport photo 20kb"`, and `"nadra passport photo size 20kb"` remain **HELD** (not supported by code).

### (c) Client-Side vs. Server/API Processing
- `/tools/pdf-compressor`: Client-side only in browser (`src/app/tools/pdf-compressor/page.tsx:244-290`, `src/data/toolsPrivacy.ts:13-20`).
- `/tools/img-to-word`: Calls server API `https://api.compixor-ai.cloud/api/convert/img-to-docx` (`src/utils/imgToWordEngine.ts:140`, `src/lib/api-config.ts:12`, `src/data/toolsPrivacy.ts:101-108`).
- `/tools/passport-photo`: Hybrid — cropping, sizing, and layout run in browser; AI background removal calls server API `https://api.compixor-ai.cloud` (`src/utils/backgroundMatting.ts:101-110, 224`, `src/data/toolsPrivacy.ts:85-92`).
- `/tools/remove-watermark`: Client-side only in browser (`src/components/PdfWatermarkClient.tsx`, `src/data/toolsPrivacy.ts:37-44`).
- `/tools/unlock-pdf`: Client-side only in browser via `pdf-lib` (`src/components/UnlockPdfClient.tsx:134-135`, `src/data/toolsPrivacy.ts:53-60`).
- `/tools/word-compressor`: Client-side only in browser via `JSZip` (`src/app/tools/word-compressor/page.tsx:108-112`, `src/data/toolsPrivacy.ts:61-68`).
- `/tools/add-watermark`: Client-side only in browser (`src/components/PdfWatermarkClient.tsx`, `src/data/toolsPrivacy.ts:29-36`).

---

## Part 1: Current Coverage

### 1. `/tools/pdf-compressor` & `/blog/how-to-compress-pdf-without-losing-quality`
- **`/tools/pdf-compressor`**:
  - `<title>`: `Compress PDF Online Free – Reduce PDF Size | Compixor`
  - `meta description`: `Compress PDF online free with this free PDF size reducer. Choose a compression strength, shrink the file in your browser and download it.`
  - `H1`: `Free PDF Compressor Online`
  - `H2/H3`: `Document in Batch Queue`, `Zero Rasterization`, `Size Inflation Guard`, `Batch Support`, `How PDF Compression Works in Your Browser`, `Load & Parse Document in Memory`, `Native Stream & Image Optimization`, `Instant Safe Download`
  - `First P`: `Reduce PDF file sizes with intelligent native stream optimization. Preserves 100% crisp vector text, sharp fonts, and embedded layouts — zero blurry pixels, zero uploads.`
  - `FAQ questions`: `How can I compress PDF online free without uploading my files?`, `Can I compress PDF to 100kb, 200kb, or 500kb for job portals?`, `Will compressing my PDF document reduce text quality or blur fonts?`, `How do I compress PDF for WhatsApp or email attachments?`, `Is there any file limit or signup required?`, `What happens if my PDF is already compressed?`, `Can I upload and compress multiple PDFs at once?`
  - `Coverage`: `compress pdf online free` (title=1, meta=1, H1=0, H2/3=0, FAQ_Q=1, firstP=0, body=1); `free pdf size reducer` (meta=1); `free pdf compress online`, `reduce pdf size online free`, `pdf size reducer free`, `pdf file compressor free` (0 across all).
- **`/blog/how-to-compress-pdf-without-losing-quality`**:
  - `<title>`: `Compress a PDF File Without Losing Quality | Compixor`
  - `meta description`: `Learn how to compress a PDF file and reduce PDF size without losing quality. Compare compression settings by use case and follow 3 simple steps.`
  - `H1`: `How to Shrink PDF File Size While Keeping Text and Images Crisp`
  - `H2s`: `How PDF Compression Works (In Plain English)`, `Recommended Settings by Use Case`, `Real Test Results Benchmark`, `Scenario Guide: Resumes, Scanned Contracts, and Blueprints`, `Client-Side Privacy: Why Browser-Based Compression Matters`
  - `Coverage`: `how to compress a pdf file` (metaDesc=1, H1=0, H2=0, FAQ_Q=0, firstP=0, body=0).

### 2. `/tools/passport-photo` & `/blog/passport-size-photo-maker-online-free`
- **`/tools/passport-photo`**:
  - `<title>`: `Pakistan Passport Photo Size 35x45 mm | Compixor`
  - `meta description`: `Pakistan passport photo size is 35x45 mm. Make a passport size photo online with country size presets and biometric guides.`
  - `H1`: `Free Passport Size Photo Maker Online`
  - `H2/H3`: `How to make a passport size photo online`, `Pakistan NADRA passport photo size`, `Passport Photo Size by Country (Requirements Matrix)`, `Official Passport Photo Do's and Don'ts`, `Features`, `Tips for a better passport photo`, `How Passport Photo Prints Are Made at a Studio and at Home`, `Compixor vs. Alternative Passport Photo Makers`
  - `Coverage`: `pakistan passport photo size` (title=1, meta=1, H1=0, H2/3=0, FAQ_Q=0, firstP=0, body=0; close variant `Pakistan NADRA passport photo size` in H2); `passport size photo online` (meta=1, H2=1, body=3).
- **`/blog/passport-size-photo-maker-online-free`**:
  - `<title>`: `Passport & NADRA Photo Size Guide (35x45mm) | Compixor`
  - `meta description`: `Master official Pakistan passport, NADRA CNIC, and PAK-ID online photo requirements. Exact 35x45 mm specs, white vs blue background, 300 DPI print guidelines.`
  - `H1`: `Pakistani Passport & NADRA Photo Size Guide: 35×45 mm 300 DPI Specifications`
  - `H2s`: `Why Use an Online Passport Size Photo Maker?`, `How to Make a Passport Size Photo Online Free (Step by Step)`, `Passport Photo with White Background, Blue Background, or Any Colour`, `Passport Photo Sizes by Country`, `Print Passport Photos on an A4 Sheet`, `Tips for a Photo That Won't Be Rejected`, `Frequently Asked Questions`, `Final Thoughts: Create Your Passport Photo Today`
  - `Coverage`: `pakistan passport photo size` (0 exact; `Pakistani Passport & NADRA Photo Size` in H1); `passport size photo online` (H2=1, body=1).

### 3. `/tools/remove-watermark` & `/blog/remove-watermark-from-pdf-cleanly`
- **`/tools/remove-watermark`**:
  - `<title>`: `Remove Watermark from PDF Free Online | Compixor`
  - `meta description`: `Remove watermark from PDF free online. Delete DRAFT, SAMPLE and other watermarks from your PDF in your browser.`
  - `H1`: `Remove Watermark from PDF Online Free`
  - `H2/H3`: None in `page.tsx` (rendered inside `PdfWatermarkClient`).
  - `First P`: `Erase watermarks, logos, and stamps cleanly with intelligent text stream stripping and interactive vector redaction. Remove background stamps from single pages or entire documents with zero server uploads.`
  - `Coverage`: `remove watermark from pdf` (title=1, meta=1, H1=1, FAQ_Q=1, body=2); `remove watermark from pdf free online` (title=1, meta=1, H1=0, FAQ_Q=0, body=0).
- **`/blog/remove-watermark-from-pdf-cleanly`**:
  - `<title>`: `How to Remove a Watermark from a PDF Cleanly | Compixor`
  - `meta description`: `Learn how PDF watermarks are stored and how to remove a watermark from a PDF cleanly, without blurring text. 4 steps plus troubleshooting for scans.`
  - `H1`: `How to Remove Watermark Overlays from a PDF Cleanly`
  - `H2s`: `How PDF Watermarks Are Structured in Document Syntax`, `Vector Object Stripping vs. Image Paint-Over Methods`, `Step-by-Step Guide to Removing Watermarks Cleanly`, `Troubleshooting Flattened Scans & Inpainted Watermarks`
  - `Coverage`: `how to remove a watermark from a pdf` (metaTitle=1, metaDesc=1, H1=0, H2=0, FAQ_Q=0, firstP=0, body=0).

### 4. `/tools/unlock-pdf` & `/blog/how-to-remove-password-from-pdf`
- **`/tools/unlock-pdf`**:
  - `<title>`: `Remove Password from PDF – Unlock PDF Free | Compixor`
  - `meta description`: `Remove password from PDF free. Unlock a PDF you own with its password and lift printing or copying restrictions, decrypted in your browser.`
  - `H1`: `Unlock PDF & Remove Password`
  - `H2/H3`: `How to Unlock and Remove PDF Passwords`, `Unlock PDFs Privately in Your Browser`, `Remove All Restrictions`, `Zero Remote Transmission`, `100% Quality Preserved`
  - `First P`: `Remove password security and permission restrictions from your encrypted PDF documents. Decrypt your files instantly in your browser without transmitting any sensitive data over the internet.`
  - `Coverage`: `remove password from pdf` (title=1, meta=1, H1=0, H2/3=0, FAQ_Q=1, firstP=0, body=1); `unlock pdf` (title=1, H1=1, H2/3=1, FAQ_Q=3, body=5).
- **`/blog/how-to-remove-password-from-pdf`**:
  - `<title>`: `How to Remove a Password from a PDF File | Compixor`
  - `meta description`: `Learn the difference between open and permissions passwords and how to remove a password from a PDF. Step-by-step guide with a method comparison.`
  - `H1`: `How to Decrypt Protected PDF Files and Eliminate Printing Restrictions`
  - `H2s`: `Permissions Password vs. Open Password: Critical Differences`, `How Cryptographic Decryption Works (AES-128 & AES-256)`, `Comparison of PDF Password Removal Methods`, `Step-by-Step Guide to Permanently Unlocking a PDF`, `Troubleshooting: When You Do Not Know the Password`
  - `Coverage`: `how to remove a password from a pdf` (metaTitle=1, metaDesc=1, H1=0, H2=0, FAQ_Q=0, firstP=0, body=0); `unlock pdf` (firstP=1, body=3).

### 5. `/tools/word-compressor` & `/blog/how-to-compress-word-docx-files`
- **`/tools/word-compressor`**:
  - `<title>`: `Compress Word Document – Reduce DOCX Size | Compixor`
  - `meta description`: `Compress Word documents and reduce Word file size by downscaling the images inside your DOCX. Runs in your browser.`
  - `H1`: `Free Word Document Compressor`
  - `H2/H3`: `Why Use Compixor to Compress Word Files?`, `Reduce File Size Drastically`, `Maintain Document Quality`, `Free to Use`, `Fast Processing`, `Secure and Private`, `No Software Needed`, `How Word Document Compression Works`, `Unzip DOCX Locally in Browser`, `Optimize Embedded Images & Repack XML`, `Ready for Strict Email Caps & Portals`
  - `First P`: `Shrink bulky Microsoft Word files by optimizing embedded graphics and re-packing XML structures.`
  - `Coverage`: `compress word document` (title=1, meta=1, H1=0, H2/3=0, FAQ_Q=1, firstP=0, body=2); `reduce word file size` (meta=1, others=0).
- **`/blog/how-to-compress-word-docx-files`**:
  - `<title>`: `Compress a Word Document and Reduce File Size | Compixor`
  - `meta description`: `Learn why Word files get so large and how to compress a Word document and reduce DOCX file size. Includes a manual vs tool comparison and 3 steps.`
  - `H1`: `How to Reduce Microsoft Word DOCX File Size Without Formatting Damage`
  - `H2s`: `Why Word Documents Get So Large: The OOXML Architecture`, `Manual Compression vs. Compixor Client-Side Optimization`, `Step-by-Step Guide: How to Compress Word Documents Online`, `Best Practices for Keeping Word Files Lean During Authoring`
  - `Coverage`: `how to compress a word document` (metaDesc=1, others=0); `compress word document` (H2=1, body=1); `reduce word file size` (0).

### 6. `/tools/add-watermark` & `/blog/how-to-add-watermark-to-pdf`
- **`/tools/add-watermark`**:
  - `<title>`: `Add Watermark to PDF Online Free | Compixor`
  - `meta description`: `Add a text or image watermark to a PDF online for free. Set position, angle and opacity, then download the watermarked PDF in your browser.`
  - `H1`: `Add Watermark to PDF Online Free`
  - `H2/H3`: None in `page.tsx` (rendered inside `PdfWatermarkClient`).
  - `First P`: `Add custom vector text stamps or transparent PNG logo watermarks across all pages or custom page ranges. Full control over opacity, rotation, font style, and precise positioning with zero server uploads.`
  - `Coverage`: `add watermark to pdf` (title=1, H1=1, FAQ_Q=1, body=2).
- **`/blog/how-to-add-watermark-to-pdf`**:
  - `<title>`: `How to Add a Watermark to a PDF for Free | Compixor`
  - `meta description`: `Learn how to add a text or image watermark to a PDF for free. 4 steps, DRAFT and logo examples, plus a comparison of free watermark tools.`
  - `H1`: `How to Apply Secure Text and Logo Watermark Stamps to PDF Contracts`
  - `H2s`: `Why Should You Add a Watermark to a PDF?`, `How to Add a Watermark in PDF for Free Online (4 Simple Steps)`, `How to Add a "DRAFT" Watermark to a PDF`, `How to Add a Logo or Image Watermark to a PDF`, `Top Free PDF Watermark Tools Compared`, `Advanced Placement: PDF Background Watermark vs. Page Watermark`, `Security Tip: Flatten Your PDF to Prevent Watermark Removal`
  - `Coverage`: `how to add a watermark to a pdf` (metaTitle=1, others=0; close variant `How to Add a Watermark in PDF for Free Online` in H2).

### 7. `/tools/img-to-word` & `/blog/extract-text-from-image-to-word` *(See HELD section in Part 2)*
- **`/tools/img-to-word`**:
  - `<title>`: `Image to Word Converter Online Free - OCR | Compixor`
  - `meta description`: `Convert JPG, PNG, or WEBP images to editable Word DOCX free online. High-accuracy neural OCR for 10+ languages with instant download.`
  - `H1`: `Image to Word Converter Online Free`
  - `H2/H3`: `Universal Neural OCR`, `Native DOCX Typography`, `Multi-Language & Layouts`, `How Image to Word OCR Works`, `Load & Preprocess Image Securely`, `Neural OCR Text Recognition`, `Instant Safe DOCX Download`
  - `First P`: `Convert JPG, PNG, WebP, or scanned photos into fully editable Microsoft Word (.docx) documents with Universal AI OCR. Preserves paragraph layout, text formatting, and table grids — secure HTTPS processing, zero blurry pixels.`
  - `Coverage`: `image to word converter free` (0 exact; `Image to Word Converter Online Free` in title/H1); `jpg to word`, `convert picture to word free`, `images to word converter free`, `image to doc converter free`, `jpg to word converter free`, `image to word file converter` (0 exact across all).
- **`/blog/extract-text-from-image-to-word`**:
  - `<title>`: `How to Convert JPG to Word with OCR | Compixor`
  - `meta description`: `Learn how to convert a JPG or picture to an editable Word document using OCR. Steps, accuracy tips and a free image to Word tool.`
  - `H1`: `How to Extract Text from an Image into Word via OCR`
  - `H2s`: `How Modern Neural OCR Technology Works`, `Best Practices to Maximize OCR Accuracy`, `OCR Accuracy Benchmarks Across Different Document Types`, `Step-by-Step Guide: How to Convert Images to Word Online`, `Confidentiality: Keeping Personal Scans & Receipts Safe`
  - `Coverage`: `how to convert jpg to word` (metaTitle=1, others=0); `jpg to word` (metaTitle=1, others=0).

---

## Part 2: Proposals

### 1. `/tools/pdf-compressor`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 | `Free PDF Compressor Online` | **REPLACES EXISTING TEXT:** `Compress PDF Online Free` | `compress pdf online free` | Put exact primary keyword in H1 |
| First sentence of intro (`page.tsx`) | `Reduce PDF file sizes with intelligent native stream optimization.` | **REPLACES EXISTING TEXT:** `Reduce PDF size online free with intelligent native stream optimization using this free PDF size reducer.` | `reduce pdf size online free`, `free pdf size reducer` | Add two secondary keywords naturally in hero intro |
| H2 (`page.tsx`) | `How PDF Compression Works in Your Browser` | **REPLACES EXISTING TEXT:** `How This PDF File Compressor Free Tool Works in Your Browser` | `pdf file compressor free` | Place secondary keyword in H2 without altering client-side claim |
| FAQ Q1 (`seo-config.ts`) | `How can I compress PDF online free without uploading my files?` | *(Keep — already contains `compress pdf online free`)* | — | Rule 5: keep existing heading/FAQ with target keyword |
| FAQ Q4 (`seo-config.ts`) | `How do I compress PDF for WhatsApp or email attachments?` | **REPLACES EXISTING TEXT:** `How do I use this free pdf compress online tool for WhatsApp or email attachments?` | `free pdf compress online` | Natural placement of secondary keyword |

### 2. `/blog/how-to-compress-pdf-without-losing-quality`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `How to Shrink PDF File Size While Keeping Text and Images Crisp` | **REPLACES EXISTING TEXT:** `How to Compress a PDF File Without Losing Text or Image Quality` | `how to compress a pdf file` | Align H1 with blog primary query (distinct from tool query) |
| First sentence of intro | `You finish preparing a multi-page business proposal, contract, or academic report, go to email it or upload it to an official portal, and run into a harsh barrier: 'File size exceeds limit.'` | **REPLACES EXISTING TEXT:** `Learning how to compress a PDF file without blurring text solves the 'File size exceeds limit' barrier when emailing proposals or uploading reports.` | `how to compress a pdf file` | Answer-first opening with primary blog keyword |
| H2 #1 | `How PDF Compression Works (In Plain English)` | **REPLACES EXISTING TEXT:** `How a PDF Size Reducer Free of Quality Loss Works (In Plain English)` | `pdf size reducer free` | Include secondary keyword in H2 |

### 3. `/tools/passport-photo`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`passport-photo-client.tsx`) | `Free Passport Size Photo Maker Online` | **REPLACES EXISTING TEXT:** `Pakistan Passport Photo Size (35×45 mm) & Online Maker` | `pakistan passport photo size` | Put primary keyword in H1 while keeping maker context |
| H2 (`page.tsx`) | `Pakistan NADRA passport photo size` | *(Keep — close variant already present; or keep as-is per Rule 5)* | — | Rule 5 |
| H2 (`page.tsx`) | `How to make a passport size photo online` | *(Keep — already contains `passport size photo online`)* | — | Rule 5 |

### 4. `/blog/passport-size-photo-maker-online-free`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `Pakistani Passport & NADRA Photo Size Guide: 35×45 mm 300 DPI Specifications` | **REPLACES EXISTING TEXT:** `How to Meet Pakistan Passport Photo Size Rules (35×45 mm 300 DPI)` | `pakistan passport photo size` (`how to ...` form) | Use blog-intent phrasing with primary keyword family |
| H2 #2 | `How to Make a Passport Size Photo Online Free (Step by Step)` | *(Keep — already contains `passport size photo online`)* | — | Rule 5 |
| First sentence of intro | `Looking for a reliable passport size photo maker online free to create official biometric portraits without visiting an expensive photo studio?` | **REPLACES EXISTING TEXT:** `To meet official Pakistan passport photo size rules (35×45 mm at 300 DPI) without visiting a studio, you can prepare a compliant portrait at home.` | `pakistan passport photo size` | Answer-first opening using existing 35×45 mm / 300 DPI facts |

### 5. `/tools/remove-watermark`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`page.tsx`) | `Remove Watermark from PDF Online Free` | **REPLACES EXISTING TEXT:** `Remove Watermark from PDF Free Online` | `remove watermark from pdf`, `remove watermark from pdf free online` | Exact primary + secondary match in H1 |
| First sentence of intro (`page.tsx`) | `Erase watermarks, logos, and stamps cleanly with intelligent text stream stripping and interactive vector redaction.` | *(Keep — already clear and concise)* | — | No change needed |
| FAQ Q1 (`seo-config.ts`) | `How to remove watermark from PDF without software or Adobe Acrobat?` | *(Keep — already contains `remove watermark from pdf`)* | — | Rule 5 |

### 6. `/blog/remove-watermark-from-pdf-cleanly`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `How to Remove Watermark Overlays from a PDF Cleanly` | **REPLACES EXISTING TEXT:** `How to Remove a Watermark from a PDF Cleanly` | `how to remove a watermark from a pdf` | Exact blog primary keyword in H1 |
| First sentence of intro | `Watermarks like 'DRAFT' or 'SAMPLE' can distract readers and look unprofessional in meetings.` | **REPLACES EXISTING TEXT:** `Learning how to remove a watermark from a PDF cleanly lets you clear 'DRAFT' or 'SAMPLE' stamps without blurring text.` | `how to remove a watermark from a pdf` | Answer-first opening using existing facts |
| H2 #3 | `Step-by-Step Guide to Removing Watermarks Cleanly` | **REPLACES EXISTING TEXT:** `How to Remove a Watermark from a PDF Step by Step` | `how to remove a watermark from a pdf` | Clear task heading with primary blog keyword |

### 7. `/tools/unlock-pdf`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`page.tsx`) | `Unlock PDF & Remove Password` | **REPLACES EXISTING TEXT:** `Remove Password from PDF – Unlock PDF` | `remove password from pdf`, `unlock pdf` | Primary keyword first, secondary keyword preserved |
| H2 (`page.tsx`) | `How to Unlock and Remove PDF Passwords` | **REPLACES EXISTING TEXT:** `How to Unlock PDF Files and Remove Password Restrictions` | `unlock pdf` | Natural task H2 |
| FAQ Q2 (`seo-config.ts`) | `Can I remove password from PDF permanently?` | *(Keep — already contains `remove password from pdf`)* | — | Rule 5 |

### 8. `/blog/how-to-remove-password-from-pdf`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `How to Decrypt Protected PDF Files and Eliminate Printing Restrictions` | **REPLACES EXISTING TEXT:** `How to Remove a Password from a PDF and Lift Printing Restrictions` | `how to remove a password from a pdf` | Exact blog primary keyword in H1 |
| H2 #4 | `Step-by-Step Guide to Permanently Unlocking a PDF` | **REPLACES EXISTING TEXT:** `How to Remove a Password from a PDF Step by Step` | `how to remove a password from a pdf` | Clear task H2 with primary blog keyword |
| First sentence of intro | `Entering a password every single time you need to open an encrypted utility bill, bank statement, employee tax form, or archived contract is tedious.` | **REPLACES EXISTING TEXT:** `Knowing how to remove a password from a PDF you own saves you from re-entering passphrases on utility bills, bank statements, or archived contracts.` | `how to remove a password from a pdf` | Natural opening with primary blog keyword |

### 9. `/tools/word-compressor`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`page.tsx`) | `Free Word Document Compressor` | **REPLACES EXISTING TEXT:** `Compress Word Document – Reduce Word File Size` | `compress word document`, `reduce word file size` | Primary + secondary keyword in H1 |
| First sentence of intro (`page.tsx`) | `Shrink bulky Microsoft Word files by optimizing embedded graphics and re-packing XML structures.` | **REPLACES EXISTING TEXT:** `Compress Word document files and reduce Word file size by optimizing embedded graphics and re-packing XML structures.` | `compress word document`, `reduce word file size` | Natural placement in hero intro |
| FAQ Q1 (`seo-config.ts`) | `How to compress Word document online free without uploading files?` | *(Keep — already contains `compress word document`)* | — | Rule 5 |

### 10. `/blog/how-to-compress-word-docx-files`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `How to Reduce Microsoft Word DOCX File Size Without Formatting Damage` | **REPLACES EXISTING TEXT:** `How to Compress a Word Document and Reduce Word File Size` | `how to compress a word document`, `reduce word file size` | Exact blog primary keyword + secondary in H1 |
| H2 #3 | `Step-by-Step Guide: How to Compress Word Documents Online` | *(Keep — already contains `compress word document`)* | — | Rule 5 |
| First sentence of intro | `Emailing a Microsoft Word document only to have your email server bounce back with an 'Attachment Size Exceeds 25MB' error is an all-too-common frustration.` | **REPLACES EXISTING TEXT:** `Learning how to compress a Word document prevents 'Attachment Size Exceeds 25MB' email bounce errors without damaging layout.` | `how to compress a word document` | Answer-first opening using existing 25MB fact |

### 11. `/tools/add-watermark`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`page.tsx`) | `Add Watermark to PDF Online Free` | *(Keep — already contains `add watermark to pdf`)* | `add watermark to pdf` | Rule 5 |
| FAQ Q1 (`seo-config.ts`) | `How can I add watermark to PDF online free without uploading files?` | *(Keep — already contains `add watermark to pdf`)* | — | Rule 5 |

### 12. `/blog/how-to-add-watermark-to-pdf`
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `How to Apply Secure Text and Logo Watermark Stamps to PDF Contracts` | **REPLACES EXISTING TEXT:** `How to Add a Watermark to a PDF (Text and Logo Stamps)` | `how to add a watermark to a pdf` | Exact blog primary keyword in H1 |
| H2 #2 | `How to Add a Watermark in PDF for Free Online (4 Simple Steps)` | **REPLACES EXISTING TEXT:** `How to Add a Watermark to a PDF for Free Online (4 Simple Steps)` | `how to add a watermark to a pdf` | Natural grammar fix matching primary keyword |
| First sentence of intro | `Protecting confidential documents, contracts, and creative work requires clear attribution before sharing files across the web.` | **REPLACES EXISTING TEXT:** `Learning how to add a watermark to a PDF helps protect confidential contracts and creative work before sharing files across the web.` | `how to add a watermark to a pdf` | Natural opening with primary blog keyword |

---

## Target Size KB Keywords (Verified in PDF Compressor)

*Verified in `src/app/tools/pdf-compressor/page.tsx:73-115, 143-144, 1250-1291`: the PDF Compressor provides `Extreme / Portal Ready (<100KB - 500KB)` and a `Target Maximum Size (KB)` slider/input (`50–5000 KB`).*

| page | element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- | --- |
| `/tools/pdf-compressor` | FAQ Q2 (`seo-config.ts`) | `Can I compress PDF to 100kb, 200kb, or 500kb for job portals?` | *(Keep — already covers `to 100kb`, `200kb`, `500kb`)* | `compress pdf to 100kb / 200kb / 500kb` | Rule 5: feature verified in code |
| `/blog/how-to-compress-pdf-without-losing-quality` | H2 #2 (`blogsData.ts`) | `Recommended Settings by Use Case` | **REPLACES EXISTING TEXT:** `Recommended Settings by Use Case (Under 100 KB, 200 KB, or 500 KB)` | `100 KB / 200 KB / 500 KB` | Matches existing Visa/Portal `< 500 KB` row and PDF Compressor target-size feature |

*(Note: `"to 20kb"`, `"passport photo 20kb"`, and `"nadra passport photo size 20kb"` remain **HELD** because `/tools/passport-photo` only supports down to `Under 30 KB`.)*

---

## HELD UNTIL OCR QUALITY IS CONFIRMED

### `/tools/img-to-word`
*(Server-based tool: files are sent over encrypted HTTPS to our server per `src/utils/imgToWordEngine.ts:140` and `src/data/toolsPrivacy.ts:101-108`.)*

| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`page.tsx`) | `Image to Word Converter Online Free` | **REPLACES EXISTING TEXT:** `Image to Word Converter Free (JPG to Word)` | `image to word converter free`, `jpg to word` | Put exact primary and top secondary keyword in H1 |
| First sentence of intro (`page.tsx`) | `Convert JPG, PNG, WebP, or scanned photos into fully editable Microsoft Word (.docx) documents with Universal AI OCR.` | **REPLACES EXISTING TEXT:** `Convert picture to word free by turning JPG, PNG, WebP, or scanned photos into editable Microsoft Word (.docx) files with our JPG to Word converter free via encrypted HTTPS.` | `convert picture to word free`, `jpg to word converter free` | Natural hero copy; preserves encrypted HTTPS server wording |
| H2 (`page.tsx`) | `How Image to Word OCR Works` | **REPLACES EXISTING TEXT:** `How This Image to Word File Converter Works` | `image to word file converter` | Place secondary keyword in H2 |
| FAQ Q2 (`seo-config.ts`) | `What image formats can I convert to Word?` | **REPLACES EXISTING TEXT:** `What formats work with this images to word converter free tool?` | `images to word converter free` | Natural FAQ phrasing |
| FAQ Q4 (`seo-config.ts`) | `Does the Word output preserve headings and bullet lists?` | **REPLACES EXISTING TEXT:** `Does this image to doc converter free tool preserve headings and bullet lists?` | `image to doc converter free` | Natural FAQ phrasing |

### `/blog/extract-text-from-image-to-word` *(Paired with held `/tools/img-to-word`)*
| element | current text | proposed text | keywords used | reason |
| --- | --- | --- | --- | --- |
| H1 (`title`) | `How to Extract Text from an Image into Word via OCR` | **REPLACES EXISTING TEXT:** `How to Convert JPG to Word and Extract Text from Images via OCR` | `how to convert jpg to word` | Align blog H1 with blog primary query |
| First sentence of intro | `Re-typing printed contracts, receipts, or book pages by hand is slow and frustrating.` | **REPLACES EXISTING TEXT:** `Learning how to convert JPG to word with OCR eliminates slow hand-typing of printed contracts, receipts, and book pages.` | `how to convert jpg to word` | Natural opening with primary blog keyword |

---

## Summary Table

| page | primary keyword currently in H1 | primary keyword proposed in H1 | secondary keywords added |
| --- | --- | --- | --- |
| `/tools/pdf-compressor` | no | yes | 4 (`reduce pdf size online free`, `free pdf size reducer`, `pdf file compressor free`, `free pdf compress online`) |
| `/blog/how-to-compress-pdf-without-losing-quality` | no | yes | 1 (`pdf size reducer free`) |
| `/tools/passport-photo` | no | yes | 0 (`passport size photo online` already in H2) |
| `/blog/passport-size-photo-maker-online-free` | no | yes | 0 (`passport size photo online` already in H2) |
| `/tools/remove-watermark` | yes | yes | 1 (`remove watermark from pdf free online`) |
| `/blog/remove-watermark-from-pdf-cleanly` | no | yes | 0 |
| `/tools/unlock-pdf` | no | yes | 0 (`unlock pdf` already in H1) |
| `/blog/how-to-remove-password-from-pdf` | no | yes | 0 |
| `/tools/word-compressor` | no | yes | 1 (`reduce word file size`) |
| `/blog/how-to-compress-word-docx-files` | no | yes | 1 (`reduce word file size`) |
| `/tools/add-watermark` | yes | yes | 0 |
| `/blog/how-to-add-watermark-to-pdf` | no | yes | 0 |
| `/tools/img-to-word` *(HELD)* | no | yes | 6 (`jpg to word`, `convert picture to word free`, `jpg to word converter free`, `image to word file converter`, `images to word converter free`, `image to doc converter free`) |
| `/blog/extract-text-from-image-to-word` *(HELD)* | no | yes | 0 |
