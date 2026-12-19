import { FaqItem } from '@/components/JsonLd';

export const homeFaqs: FaqItem[] = [
  {
    q: 'How does Compixor process files privately?',
    a: '9 of our tools process files 100% in your browser memory with zero uploads, instantly processing on your device. Our 3 specialized utilities (PDF to Word, Image to Word, and Passport Photo background removal) process files securely over encrypted HTTPS with zero permanent storage.',
  },
  {
    q: 'Is there a limit on how many files I can process?',
    a: 'No! There are no artificial hourly limits, paywalls, subscriptions, or queue throttles.',
  },
  {
    q: 'Can I use this on corporate or sensitive business files?',
    a: 'Yes. For our 9 client-side tools, files never leave your device. For server-assisted utilities, files are processed over encrypted HTTPS and not stored; deleted right after processing.',
  },
  {
    q: 'Are printable passport photos formatted correctly for retail printing?',
    a: 'Yes. Our 4x6" printable sheet is rendered at exact 300 DPI resolution, so you can order a standard 4x6" print at CVS, Walgreens, Boots, or Walmart for pennies.',
  },
];

export const pdfCompressorFaqs: FaqItem[] = [
  {
    q: 'How does the Native PDF optimizer preserve vector text?',
    a: "Compixor's PDF Compressor works directly with the PDF's internal content streams instead of converting pages into flattened images (rasterizing). It identifies and removes redundant object data, compresses embedded fonts and streams, and strips unused metadata — while leaving vector paths, text outlines, and form fields fully intact. This means your PDF stays crisp at any zoom level, unlike tools that shrink file size by turning pages into low-resolution images.",
  },
  {
    q: 'Will my text still be selectable (Ctrl+F) and sharp?',
    a: "Yes. Because compression happens at the stream level and not through rasterization, all text remains fully selectable, searchable (Ctrl+F), and copy-pasteable after compression. Fonts are optimized but never converted to images, so there's no blur or pixelation at any zoom level.",
  },
  {
    q: 'What happens if my PDF is already compressed?',
    a: "Compixor's Size Inflation Guard automatically detects when a PDF is already optimized. If running compression again would increase the file size, the tool automatically returns your original file untouched — so you never end up with a larger file than you started with.",
  },
  {
    q: 'Can I upload multiple PDFs at once?',
    a: 'Yes. You can drop or select up to 5 PDF files at once (each up to 100MB). All files are compressed concurrently in your browser with live progress tracking, and you can download them individually or as a single ZIP archive — all without any file ever leaving your device.',
  },
];

export const wordCompressorFaqs: FaqItem[] = [
  {
    q: 'How does DOCX compression work in the browser?',
    a: "A .docx file is actually a ZIP archive containing XML files and embedded media (usually images). Compixor's Word Compressor unzips the document entirely inside your browser, finds embedded images, re-encodes them at an optimized quality/size ratio, repacks the XML structure efficiently, and rebuilds the .docx — all without uploading anything to a server.",
  },
  {
    q: 'Will my fonts, tables, margins, or formulas change?',
    a: "No. Compression only targets embedded images — fonts, tables, margins, headers/footers, styles, and any formulas or embedded objects are left completely untouched. Your document's structure and formatting remain identical; only the file size shrinks.",
  },
  {
    q: 'What if my Word document has no images?',
    a: "If your document contains no embedded images, there's very little to compress — text and XML markup are already extremely lightweight. In this case, Compixor will return your file with minimal or no size change, since further compression would provide no real benefit.",
  },
];

export const addWatermarkFaqs: FaqItem[] = [
  {
    q: 'Does this tool upload my documents to any server?',
    a: 'No. 9 tools run 100% in your browser memory on your device with zero photo or document uploads. Specialized utilities (PDF to Word, Image to Word, and Passport Photo) process securely over HTTPS with zero permanent file storage.',
  },
  {
    q: 'Will adding a watermark flatten or rasterize my PDF text?',
    a: 'No! Unlike tools that convert entire pages into low-resolution JPEG images, Compixor injects native vector text layers and XObjects directly into the PDF content stream. The underlying text remains crisp, vector-sharp, and selectable.',
  },
  {
    q: 'Can I customize font, opacity, and rotation of the watermark?',
    a: 'Yes. You can configure full opacity, angle of rotation, font sizes, custom hex colors, layer positioning (over or under existing text), and apply to single pages, custom ranges, or the entire document.',
  },
  {
    q: 'Are my watermark settings saved between browser sessions?',
    a: 'Yes. Your selected text, font, color, opacity, rotation, scale, and layout preferences are automatically saved in your browser’s localStorage.',
  },
];

export const removeWatermarkFaqs: FaqItem[] = [
  {
    q: 'How does lossless watermark removal work?',
    a: 'Watermarks created with Compixor are tagged with structured marked content (/Artifact /CompixorWatermark). When removing, our engine strips the dedicated watermark stream while leaving every original page content stream byte-identical.',
  },
  {
    q: 'Can I remove watermarks from PDFs created by other software?',
    a: 'Yes. You can use our "Targeted Text Matcher" to strip matching text operators from the PDF stream, or the "Interactive Erase Box" tool to vector-redact watermark blocks with zero cloud uploads.',
  },
  {
    q: 'Is any login or account required to remove watermarks?',
    a: 'No signup, login, or software installation is required. Everything runs 100% free and client-side directly inside your browser.',
  },
  {
    q: 'What happens to scanned or flattened documents?',
    a: 'For scanned/flattened pages where the watermark is baked into image pixels, automatic stream removal is not possible, so an interactive redaction patch or OCR fallback should be used.',
  },
];

export const pdfOrganizerFaqs: FaqItem[] = [
  {
    q: 'Is there a limit on how many PDFs I can merge or split?',
    a: 'No! Because all processing takes place entirely on your device using client-side WebAssembly, there are no artificial file count limits, daily quotas, or paywalls. You can merge as many documents as your browser memory allows.',
  },
  {
    q: 'Are my confidential documents uploaded to any server?',
    a: 'Never. 9 tools run 100% in your browser memory on your device with zero photo or document uploads. Specialized utilities (PDF to Word, Image to Word, and Passport Photo) process securely over HTTPS with zero permanent file storage.',
  },
  {
    q: 'How does the range input syntax work for splitting?',
    a: 'You can enter single pages or page ranges separated by commas, such as "1-3, 5, 8-10". Compixor automatically validates bounds, checks for reversed ranges (e.g. 10-5), removes duplicates, and visually highlights the matching pages on the interactive preview grid.',
  },
  {
    q: 'Can this tool process password-protected or encrypted PDFs?',
    a: 'For security and privacy reasons, standard password-protected PDFs must have their security encryption removed before merging or extracting pages. Compixor will immediately alert you if an uploaded PDF is password-encrypted.',
  },
];

export const passportPhotoFaqs: FaqItem[] = [
  {
    q: 'Are these passport photos officially compliant with government standards?',
    a: 'Yes, our tool follows exact official mm/inch dimensions and biometric ratios for 9+ regions (including Pakistan NADRA, US, UK, EU/Schengen, India). However, always double-check local authority guidelines before final submission.',
  },
  {
    q: 'Do I need to pay or create an account to download my passport photo?',
    a: 'No. Compixor AI is 100% free and requires no registration or payment gateways.',
  },
  {
    q: 'How does the biometric alignment guide work?',
    a: 'Our live visual overlay checks head-height, eye-level percentage, and framing requirements before you crop.',
  },
  {
    q: 'How does the Compixor AI background removal work?',
    a: 'We use high-precision portrait neural matting running securely on our server. Your photo is sent securely to our server only to remove the background. We do not store it. Your edited photo stays in your browser until you download it or close the page. It features an alpha boundary choke (to eliminate outer fringing), Gaussian edge feathering (for smooth contours along hair and shoulders), and color de-spill to neutralize residual wall color halos.',
  },
  {
    q: 'Can I download just the transparent PNG cutout without any background?',
    a: 'Yes! Select the "Cutout" tab or the "Transparent (PNG Cutout)" swatch. Downloading the single photo will export a pure 32-bit transparent PNG with soft hair edges.',
  },
  {
    q: 'How does the printable sheet with cut marks work?',
    a: 'We generate an exact 300 DPI high-resolution sheet with standard ~1.5px border outlines and corner registration crop ticks extending outside each photo, so you can cleanly cut individual copies with scissors or a paper trimmer.',
  },
  {
    q: 'Is my portrait uploaded or saved to remote servers?',
    a: 'Your photo is sent securely to our server only to remove the background. We do not store it. Your edited photo stays in your browser until you download it or close the page.',
  },
];

export const fullDpMakerFaqs: FaqItem[] = [
  {
    q: 'Why do WhatsApp and Instagram cut off my profile pictures?',
    a: "Phone cameras shoot photos in 3:4, 9:16, or 16:9 ratios, but WhatsApp, Instagram, Telegram, and Facebook all require a 1:1 square profile photo. When you upload a non-square photo directly through the app, it automatically crops the image to fit the square — which often cuts off faces, group members, or important parts of the shot. Full DP Maker fits your entire photo inside a square canvas first, so no cropping happens on the platform's end.",
  },
  {
    q: 'Does the circular guide appear on the downloaded image?',
    a: 'No. The dashed circle guide shown in the live preview is only a visual aid to help you position faces and important details within the area that will actually display as a circle on WhatsApp, Instagram, and other apps. It never appears in your final downloaded image — the exported file is always a clean square.',
  },
  {
    q: 'What is the best background fill mode?',
    a: 'It depends on your photo. Gaussian Blur works well for most photos since it extends the existing background naturally. Solid colors or gradients work best for portraits with simple or plain backgrounds. Mirror reflection works well for symmetrical or scenic shots. We recommend trying 2-3 modes in the live preview before downloading, since it only takes a second to switch.',
  },
  {
    q: 'Is my photo uploaded to any server?',
    a: "No. Full DP Maker runs entirely inside your browser using client-side image processing. Your photo is never uploaded, transmitted, or stored anywhere — it exists only in your device's memory while you're editing it, and is discarded the moment you close or refresh the tab.",
  },
  {
    q: 'Can I paste an image directly from my clipboard?',
    a: 'Yes. Press Ctrl+V (or Cmd+V on Mac) anywhere on the page after copying an image, and it will be loaded directly into the tool — no need to save the file first or use the file browser.',
  },
];

export const qrGeneratorFaqs: FaqItem[] = [
  {
    q: 'Do the generated QR codes ever expire or require a subscription?',
    a: 'No. Every QR code you create with Compixor is a static QR code — the data is encoded directly into the QR pattern itself, not linked to an external redirect service. This means it will scan correctly forever, with no subscription, no expiry date, and no risk of it stopping working if a service shuts down.',
  },
  {
    q: 'How does logo embedding work?',
    a: "When you upload a logo, Compixor automatically increases the QR code's error correction level (to High) before placing your logo in the center. QR codes are designed to remain scannable even with a portion of the pattern obscured — high error correction allows for a logo overlay without breaking the code's ability to be read.",
  },
  {
    q: 'Which format should I download for printing?',
    a: "For printing, download the SVG (vector) format. SVGs scale to any size without losing sharpness. Use PNG for digital use (websites, social media, presentations) where a vector format isn't needed.",
  },
  {
    q: 'Are Wi-Fi passwords or sensitive contact cards sent to any cloud server?',
    a: 'No. All QR code generation happens entirely in your browser. When you create a WiFi QR code or a vCard with contact details, that information is encoded directly into the QR pattern locally — it is never transmitted to, or stored on, any server.',
  },
];

export const protectPdfFaqs: FaqItem[] = [
  {
    q: 'Can I unlock a PDF if I completely forgot the password?',
    a: 'No. This tool removes permission/restriction passwords (such as printing or editing blocks) fast if you know the password. It cannot bypass or guess strong document-open encryptions (where you do not have the password), maintaining strict security boundaries.',
  },
  {
    q: 'Is it legal to unlock my PDF?',
    a: 'Yes, it is generally legal to unlock documents that you own or have explicit administrative permission to manage.',
  },
  {
    q: 'Are my password-protected documents safe?',
    a: 'Unlike Smallpdf, iLovePDF, or Adobe which decrypt files on their remote servers, Compixor AI processes everything locally in your browser memory via WebAssembly/JS — ensuring maximum confidentiality for sensitive legal and financial documents.',
  },
  {
    q: 'How does Protect PDF secure my files?',
    a: 'Protect PDF encrypts your document using AES-256 encryption directly inside your browser. Your file is never uploaded to any cloud server.',
  },
  {
    q: 'What is the difference between Open Password and Owner Password?',
    a: 'Open Password (User Password) prevents anyone from opening the file without the password. Owner Password controls permissions like printing, copying, or editing. You can set one or both — or use Owner Password alone to allow viewing but block editing.',
  },
  {
    q: 'Will password protected PDFs open on any device?',
    a: 'Yes. AES-256 encrypted PDFs are standard ISO-compliant documents that open on Adobe Acrobat, Apple Preview, Google Chrome, mobile PDF readers, and all standard viewers.',
  },
];

export const unlockPdfFaqs: FaqItem[] = [
  {
    q: 'Can I unlock a PDF if I completely forgot the password?',
    a: 'No. This tool removes permission/restriction passwords (such as printing or editing blocks) fast if you know the password. It cannot bypass or guess strong document-open encryptions (where you do not have the password), maintaining strict security boundaries.',
  },
  {
    q: 'Is it legal to unlock my PDF?',
    a: 'Yes, it is generally legal to unlock documents that you own or have explicit administrative permission to manage.',
  },
  {
    q: 'Are my password-protected documents safe?',
    a: 'Unlike Smallpdf, iLovePDF, or Adobe which decrypt files on their remote servers, Compixor AI processes everything locally in your browser memory via WebAssembly/JS — ensuring maximum confidentiality for sensitive legal and financial documents.',
  },
  {
    q: 'Will unlocking a PDF remove all restrictions?',
    a: 'Yes. The Unlock PDF tool removes both the open password and any permission restrictions, saving a fully unrestricted PDF to download.',
  },
  {
    q: 'What happens if I enter the wrong unlock password?',
    a: 'The tool will show a clear error message. The encryption library validates the password before decrypting, so no output file is generated with a wrong password.',
  },
];

export const pdfToWordFaqs: FaqItem[] = [
  {
    q: 'What is the difference between "No OCR" and "OCR" mode?',
    a: '"No OCR" mode is best for digital PDFs where the text is already selectable (you can Ctrl+C copy it). It directly extracts the text layer at near-instant speed with high formatting accuracy. "OCR" mode is for scanned documents or image-based PDFs where the text is embedded in a photograph — it uses Optical Character Recognition to read characters from image pixels and convert them into editable text.',
  },
  {
    q: 'How do I know if my PDF needs OCR mode?',
    a: 'Open your PDF in any viewer and try to select and copy some text. If you can highlight and copy text normally, use "No OCR" — it will be faster and more accurate. If you cannot select any text (cursor turns into a crosshair or arrow), your PDF is scanned and you need "OCR" mode.',
  },
  {
    q: 'Will the converted Word document be editable in Microsoft Word?',
    a: 'Yes. The output is a standard ISO/IEC 29500 compliant .docx file — fully editable in Microsoft Word, Google Docs, Apple Pages, and LibreOffice Writer. Headings, paragraphs, and text formatting are preserved as much as possible.',
  },
  {
    q: 'How accurate is OCR for Urdu, Arabic, or other languages?',
    a: 'The OCR engine supports 80+ languages. For Urdu and Arabic (right-to-left scripts), select the appropriate language before converting. Accuracy depends on scan quality — clean, high-resolution scans (200 DPI+) yield the best results.',
  },
  {
    q: 'Does Compixor store my PDF files on any server?',
    a: 'No. Files are processed over secure encrypted HTTPS and deleted immediately after conversion. We do not store your files or log their contents. For Urdu and Arabic text recognition, image portions may be processed by Google Gemini AI service.',
  },
  {
    q: 'Does the converter preserve tables, borders, and multi-column invoices?',
    a: 'Yes! Unlike basic converters that dump words into a single sentence, Compixor\'s intelligent engine performs geometric X-coordinate analysis to detect columns and table boundaries. It generates native Microsoft Word tables (<w:tbl>) with borders, proper cell padding, and right-aligned numerical values.',
  },
  {
    q: 'Can I convert my edited Word document back to PDF?',
    a: 'Yes. Once you finish editing your .docx file in Microsoft Word or Google Docs, you can re-export to PDF or use Compixor\'s PDF tools to compress, watermark, or password-protect your final PDF document with maximum privacy and speed.',
  },
  {
    q: 'Are there hidden fees, daily credit limits, or signup requirements?',
    a: 'Zero. While other services restrict daily free usage and charge for credit packs, Compixor provides free conversions with no accounts, no queues, and no paywalls.',
  },
];

