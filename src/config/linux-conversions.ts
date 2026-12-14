export type ConversionGroup = "images" | "documents" | "video-audio";

export interface LinuxConversionGuide {
  slug: string;
  from: string;
  to: string;
  group: ConversionGroup;
  title: string;
  metaTitle: string;
  description: string;
  /** Shorter meta description (about 155 characters); falls back to description */
  metaDescription?: string;
  keywords: string[];
  cliTool: string;
  cliCommand: string;
  batchCommand: string;
  installUbuntu: string;
  installFedora: string;
  installArch: string;
  whenToUse: string;
  proTip: string;
  faqs: Array<{ q: string; a: string }>;
  // false when DotMorph can't do this conversion: the page then hides its one-click block
  // and shows `dotmorphNote` (what DotMorph can do with this format) instead
  dotmorph?: boolean;
  dotmorphNote?: string;
  /** Last edit to this guide (YYYY-MM-DD); defaults to LINUX_CONVERSIONS_UPDATED */
  updatedAt?: string;
}

// The date the guides were last edited as a set; set a guide's own updatedAt when only it changes.
export const LINUX_CONVERSIONS_UPDATED = "2026-12-12";

export const linuxConversions: LinuxConversionGuide[] = [
  // ─── IMAGES ────────────────────────────────────────────────────────────────
  {
    slug: "heic-to-jpg",
    from: "HEIC",
    to: "JPG",
    group: "images",
    title: "Convert HEIC to JPG on Linux (Offline CLI & One-Click)",
    metaTitle: "Convert HEIC to JPG on Linux Offline",
    description:
      "Convert iPhone HEIC photos to JPG on Linux completely offline using heif-convert or ImageMagick, or select a whole folder of photos and convert them in one right-click with DotMorph.",
    metaDescription:
      "Convert iPhone HEIC photos to JPG on Linux offline with heif-convert or ImageMagick, or convert a whole folder in one right-click with DotMorph.",
    keywords: ["convert heic to jpg linux", "heic to jpg ubuntu", "batch convert heic linux", "heif-convert linux", "DotMorph"],
    cliTool: "libheif (heif-convert)",
    cliCommand: "heif-convert -q 92 photo.heic photo.jpg",
    batchCommand: 'for f in *.heic *.HEIC; do [ -f "$f" ] && heif-convert -q 92 "$f" "${f%.*}.jpg"; done',
    installUbuntu: "sudo apt install libheif-examples",
    installFedora: "sudo dnf install libheif-tools",
    installArch: "sudo pacman -S libheif",
    whenToUse: "iPhone and iPad photos default to HEIC, which many Linux viewers, web forms, and older apps cannot open directly.",
    proTip: "Use -q 92 for virtually lossless visual quality at roughly half the file size of -q 100.",
    faqs: [
      { q: "Can I convert iPhone HEIC photos on Ubuntu without uploading them online?", a: "Yes. Install libheif-examples and run heif-convert, or right-click any HEIC photo in Nautilus using DotMorph to convert locally." },
      { q: "Does heif-convert preserve photo orientation and EXIF data?", a: "Yes, libheif handles orientation tags properly when writing JPEG output." },
    ],
  },
  {
    slug: "heic-to-png",
    from: "HEIC",
    to: "PNG",
    group: "images",
    title: "Convert HEIC to PNG on Linux (Lossless Offline)",
    metaTitle: "Convert HEIC to PNG on Linux Offline",
    description:
      "Convert Apple HEIC images to lossless PNG on Linux using ImageMagick or heif-convert, or convert from Nautilus right-click with DotMorph.",
    keywords: ["heic to png linux", "convert heic to png ubuntu", "offline heic converter linux"],
    cliTool: "libheif (heif-convert)",
    cliCommand: "heif-convert photo.heic photo.png",
    batchCommand: 'for f in *.heic; do [ -f "$f" ] && heif-convert "$f" "${f%.heic}.png"; done',
    installUbuntu: "sudo apt install libheif-examples",
    installFedora: "sudo dnf install libheif-tools",
    installArch: "sudo pacman -S libheif",
    whenToUse: "Choose PNG over JPG when you plan to edit the image further in GIMP or Inkscape without adding JPEG compression artifacts.",
    proTip: "PNG files from 12MP phone photos can be 10–18 MB; switch to WebP if you want lossless quality with smaller files.",
    faqs: [
      { q: "Why is my PNG larger than the original HEIC?", a: "HEIC uses modern HEVC lossy compression while PNG is lossless. Converting to PNG preserves every pixel without re-compression loss." },
    ],
  },
  {
    slug: "webp-to-png",
    from: "WebP",
    to: "PNG",
    group: "images",
    title: "Convert WebP to PNG on Linux (Offline CLI & GUI)",
    metaTitle: "Convert WebP to PNG on Linux",
    description:
      "Convert WebP images downloaded from the web to transparent PNG on Linux using dwebp or ImageMagick — or right-click convert with DotMorph.",
    keywords: ["webp to png linux", "convert webp to png ubuntu", "dwebp linux command"],
    cliTool: "webp (dwebp)",
    cliCommand: "dwebp image.webp -o image.png",
    batchCommand: 'for f in *.webp; do [ -f "$f" ] && dwebp "$f" -o "${f%.webp}.png"; done',
    installUbuntu: "sudo apt install webp",
    installFedora: "sudo dnf install libwebp-tools",
    installArch: "sudo pacman -S libwebp",
    whenToUse: "Great when an app, presentation tool, or older editor rejects .webp files saved from Chrome or Firefox.",
    proTip: "dwebp preserves full alpha transparency automatically when outputting PNG.",
    faqs: [
      { q: "Does converting WebP to PNG keep transparency?", a: "Yes, dwebp preserves the alpha channel cleanly in the resulting PNG file." },
    ],
  },
  {
    slug: "png-to-webp",
    from: "PNG",
    to: "WebP",
    group: "images",
    title: "Convert PNG to WebP on Linux (Optimize Web Images)",
    metaTitle: "Convert PNG to WebP on Linux",
    description:
      "Shrink PNG screenshots and web assets by 60–80% on Linux using cwebp with lossless or high-quality lossy WebP compression — or batch-convert via DotMorph.",
    keywords: ["png to webp linux", "cwebp batch convert", "optimize png to webp ubuntu"],
    cliTool: "webp (cwebp)",
    cliCommand: "cwebp -q 85 input.png -o output.webp",
    batchCommand: 'for f in *.png; do [ -f "$f" ] && cwebp -q 85 "$f" -o "${f%.png}.webp"; done',
    installUbuntu: "sudo apt install webp",
    installFedora: "sudo dnf install libwebp-tools",
    installArch: "sudo pacman -S libwebp",
    whenToUse: "Essential for web performance, Core Web Vitals (LCP), and lightweight documentation screenshots.",
    proTip: "Add -lossless instead of -q 85 for pixel-perfect UI screenshots with sharp text.",
    faqs: [
      { q: "How much smaller is WebP than PNG?", a: "Lossy WebP (-q 85) is typically 60–80% smaller than PNG; lossless WebP is ~26% smaller while remaining bit-for-bit identical." },
    ],
  },
  {
    slug: "svg-to-png",
    from: "SVG",
    to: "PNG",
    group: "images",
    title: "Convert SVG to PNG on Linux (Crisp High-DPI Rasterization)",
    metaTitle: "Convert SVG to PNG on Linux",
    description:
      "Render crisp, transparent high-DPI PNGs from SVG vector graphics on Linux using rsvg-convert or Inkscape CLI — or convert from Nautilus with DotMorph.",
    keywords: ["svg to png linux", "rsvg-convert ubuntu", "convert svg to high res png linux"],
    cliTool: "librsvg (rsvg-convert)",
    cliCommand: "rsvg-convert -w 1024 icon.svg -o icon.png",
    batchCommand: 'for f in *.svg; do [ -f "$f" ] && rsvg-convert -w 1024 "$f" -o "${f%.svg}.png"; done',
    installUbuntu: "sudo apt install librsvg2-bin",
    installFedora: "sudo dnf install librsvg2-tools",
    installArch: "sudo pacman -S librsvg",
    whenToUse: "Exporting app icons, social banners, or vector logos at exact pixel widths without blurry edges.",
    proTip: "rsvg-convert is much faster and lighter than launching Inkscape for batch icon exports.",
    faqs: [
      { q: "Why does ImageMagick sometimes render blurry SVGs?", a: "ImageMagick needs -density before the input file; rsvg-convert handles SVG scaling natively with razor-sharp anti-aliasing." },
    ],
  },
  {
    slug: "svg-to-pdf",
    from: "SVG",
    to: "PDF",
    group: "images",
    title: "Convert SVG to Vector PDF on Linux",
    metaTitle: "Convert SVG to PDF on Linux (Keep Vector Quality)",
    description:
      "Convert SVG diagrams and logos to print-ready vector PDF on Linux without rasterization using rsvg-convert or Inkscape, or one-click via DotMorph.",
    keywords: ["svg to pdf linux", "vector svg to pdf ubuntu", "rsvg-convert pdf"],
    cliTool: "librsvg (rsvg-convert)",
    cliCommand: "rsvg-convert -f pdf -o diagram.pdf diagram.svg",
    batchCommand: 'for f in *.svg; do [ -f "$f" ] && rsvg-convert -f pdf -o "${f%.svg}.pdf" "$f"; done',
    installUbuntu: "sudo apt install librsvg2-bin",
    installFedora: "sudo dnf install librsvg2-tools",
    installArch: "sudo pacman -S librsvg",
    whenToUse: "Embedding crisp scalable diagrams into LaTeX papers, print layouts, or PDF slide decks.",
    proTip: "Because -f pdf keeps paths as true vectors, the resulting PDF stays sharp at 1000% zoom.",
    faqs: [
      { q: "Does rsvg-convert keep vector paths in PDF?", a: "Yes, it outputs true vector graphics rather than a pixelated bitmap." },
    ],
  },
  {
    slug: "avif-to-png",
    from: "AVIF",
    to: "PNG",
    group: "images",
    title: "Convert AVIF to PNG on Linux (Offline)",
    metaTitle: "Convert AVIF to PNG on Linux Offline",
    description:
      "Decode modern AVIF images to widely compatible PNG on Linux using libavif or ImageMagick — or right-click convert via DotMorph.",
    keywords: ["avif to png linux", "convert avif ubuntu", "avifdec linux"],
    cliTool: "libavif (avifdec)",
    cliCommand: "avifdec image.avif image.png",
    batchCommand: 'for f in *.avif; do [ -f "$f" ] && avifdec "$f" "${f%.avif}.png"; done',
    installUbuntu: "sudo apt install libavif-bin",
    installFedora: "sudo dnf install libavif-tools",
    installArch: "sudo pacman -S libavif",
    whenToUse: "When web images saved as .avif fail to import into older editors, CMS platforms, or Office apps.",
    proTip: "avifdec also supports multi-threaded decoding with -j all for large batches.",
    faqs: [
      { q: "Is AVIF decoding supported natively on Ubuntu?", a: "Yes, install libavif-bin for avifdec, or use DotMorph for instant GUI conversions." },
    ],
  },
  {
    slug: "png-to-ico",
    from: "PNG",
    to: "ICO",
    group: "images",
    title: "Convert PNG to Multi-Size ICO Favicon on Linux",
    metaTitle: "Convert PNG to ICO Favicon on Linux",
    description:
      "Build a multi-resolution favicon.ico (16x16, 32x32, 48x48, 256x256) from a square PNG on Linux with ImageMagick — or generate it in one click with DotMorph.",
    keywords: ["png to ico linux", "create favicon ico imagemagick linux", "convert png to ico ubuntu"],
    cliTool: "ImageMagick",
    cliCommand: "convert logo.png -define icon:auto-resize=256,64,48,32,16 favicon.ico",
    batchCommand: 'for f in *.png; do [ -f "$f" ] && convert "$f" -define icon:auto-resize=256,48,32,16 "${f%.png}.ico"; done',
    installUbuntu: "sudo apt install imagemagick",
    installFedora: "sudo dnf install ImageMagick",
    installArch: "sudo pacman -S imagemagick",
    whenToUse: "Creating crisp favicons for websites and Windows/Electron application icons from a 512x512 PNG.",
    proTip: "Start from a square 512x512 transparent PNG so every embedded ICO size scales cleanly.",
    faqs: [
      { q: "Why embed multiple sizes inside one .ico file?", a: "Browsers pick 16x16 or 32x32 for tabs while desktop shortcuts pick 48x48 or 256x256 automatically." },
    ],
  },
  {
    slug: "tiff-to-jpg",
    from: "TIFF",
    to: "JPG",
    group: "images",
    title: "Convert TIFF to JPG on Linux (Offline Batch)",
    metaTitle: "Convert TIFF to JPG on Linux",
    description:
      "Convert bulky scanned TIFF files into compact, shareable JPG images on Linux offline using ImageMagick or DotMorph.",
    keywords: ["tiff to jpg linux", "convert tif to jpg ubuntu", "batch tiff converter linux"],
    cliTool: "ImageMagick",
    cliCommand: "convert scan.tiff -quality 90 scan.jpg",
    batchCommand: 'for f in *.tif *.tiff; do [ -f "$f" ] && convert "$f" -quality 90 "${f%.*}.jpg"; done',
    installUbuntu: "sudo apt install imagemagick",
    installFedora: "sudo dnf install ImageMagick",
    installArch: "sudo pacman -S imagemagick",
    whenToUse: "Compressing massive 50 MB scanner outputs or RAW-exported TIFFs for email and web sharing.",
    proTip: "For multi-page TIFF scans, ImageMagick automatically outputs scan-0.jpg, scan-1.jpg, etc.",
    faqs: [
      { q: "What happens if my TIFF has multiple pages?", a: "Each page is exported as a numbered JPEG file automatically." },
    ],
  },

  // ─── DOCUMENTS & PDF ───────────────────────────────────────────────────────
  {
    slug: "pdf-to-png",
    from: "PDF",
    to: "PNG",
    group: "documents",
    title: "Convert PDF to PNG on Linux (High-DPI Offline)",
    metaTitle: "Convert PDF to PNG on Linux",
    description:
      "Render every PDF page as crisp 300-DPI PNG images on Linux offline using Poppler's pdftoppm — or right-click any PDF in Nautilus using DotMorph.",
    keywords: ["pdf to png linux", "pdftoppm ubuntu", "convert pdf pages to png linux"],
    cliTool: "poppler-utils (pdftoppm)",
    cliCommand: "pdftoppm -png -r 300 document.pdf page",
    batchCommand: 'for f in *.pdf; do [ -f "$f" ] && pdftoppm -png -r 200 "$f" "${f%.pdf}_page"; done',
    installUbuntu: "sudo apt install poppler-utils",
    installFedora: "sudo dnf install poppler-utils",
    installArch: "sudo pacman -S poppler",
    whenToUse: "Turning slides, invoices, or design proofs into crisp PNGs for social posts, docs, or slide decks.",
    proTip: "Use -r 150 for fast web previews and -r 300 for print-grade text sharpness.",
    faqs: [
      { q: "Why use pdftoppm instead of ImageMagick for PDFs?", a: "Ubuntu's default ImageMagick policy often blocks PDF reads for security, whereas pdftoppm works out of the box and is significantly faster." },
    ],
  },
  {
    slug: "pdf-to-jpg",
    from: "PDF",
    to: "JPG",
    group: "documents",
    title: "Convert PDF to JPG on Linux (Offline)",
    metaTitle: "Convert PDF to JPG on Linux Offline",
    description:
      "Extract PDF pages as lightweight JPG images on Linux without uploading private documents online, using pdftoppm or DotMorph.",
    keywords: ["pdf to jpg linux", "convert pdf to jpeg ubuntu", "pdftoppm jpeg"],
    cliTool: "poppler-utils (pdftoppm)",
    cliCommand: "pdftoppm -jpeg -r 200 document.pdf page",
    batchCommand: 'for f in *.pdf; do [ -f "$f" ] && pdftoppm -jpeg -r 200 "$f" "${f%.pdf}_page"; done',
    installUbuntu: "sudo apt install poppler-utils",
    installFedora: "sudo dnf install poppler-utils",
    installArch: "sudo pacman -S poppler",
    whenToUse: "When you need small image files from scanned PDFs to attach to forms, portals, or chat apps.",
    proTip: "Add -f 1 -l 1 to export only the first page as a cover thumbnail.",
    faqs: [
      { q: "How do I convert only page 1 of a PDF to JPG?", a: "Run: pdftoppm -jpeg -r 200 -f 1 -l 1 document.pdf cover" },
    ],
  },
  {
    slug: "compress-pdf",
    from: "PDF",
    to: "Compressed PDF",
    group: "documents",
    title: "Compress PDF on Linux Offline (Shrink Size Without Web Uploads)",
    metaTitle: "Compress PDF on Linux Offline",
    description:
      "Reduce huge PDF file sizes by 50–85% on Linux completely offline with Ghostscript (/ebook or /screen presets) — or right-click compress in Nautilus using DotMorph.",
    metaDescription:
      "Shrink PDF files by 50–85% on Linux offline with Ghostscript's /ebook or /screen presets, or compress from a Nautilus right-click with DotMorph.",
    keywords: ["compress pdf linux", "shrink pdf ubuntu offline", "ghostscript compress pdf", "reduce pdf size linux"],
    cliTool: "Ghostscript (gs)",
    cliCommand:
      "gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile=compressed.pdf input.pdf",
    batchCommand:
      'for f in *.pdf; do [ -f "$f" ] && gs -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile="small_$f" "$f"; done',
    installUbuntu: "sudo apt install ghostscript",
    installFedora: "sudo dnf install ghostscript",
    installArch: "sudo pacman -S ghostscript",
    whenToUse: "Shrinking resumes, contracts, and scanned documents below strict 2 MB / 5 MB upload caps without sending private PDFs to online compressors.",
    proTip: "Use /screen (72 dpi) for smallest size, /ebook (150 dpi) for balanced readability, or /printer (300 dpi) for crisp printing.",
    faqs: [
      { q: "Which Ghostscript preset gives the best size-to-quality balance?", a: "/ebook (150 dpi) keeps text razor-sharp while dramatically shrinking embedded photos." },
    ],
  },
  {
    slug: "jpg-to-pdf",
    from: "JPG",
    to: "PDF",
    group: "documents",
    title: "Convert & Merge JPG Images to PDF on Linux (Lossless)",
    metaTitle: "Convert JPG to PDF on Linux Offline",
    description:
      "Combine one or multiple JPG photos/scans into a clean PDF on Linux without re-encoding or quality loss using img2pdf — or via DotMorph's radial menu.",
    keywords: ["jpg to pdf linux", "merge images to pdf ubuntu", "img2pdf linux"],
    cliTool: "img2pdf",
    cliCommand: "img2pdf page1.jpg page2.jpg -o merged.pdf",
    batchCommand: "img2pdf *.jpg -o combined.pdf",
    installUbuntu: "sudo apt install img2pdf",
    installFedora: "sudo dnf install python3-img2pdf",
    installArch: "sudo pacman -S python-img2pdf",
    whenToUse: "Combining phone scans of receipts, IDs, or multi-page assignments into a single lightweight PDF.",
    proTip: "Unlike ImageMagick, img2pdf embeds the raw JPEG bytes directly — zero quality loss and instant speed.",
    faqs: [
      { q: "Does img2pdf reduce image quality?", a: "No, img2pdf is 100% lossless because it wraps the JPEG stream inside PDF without recompressing it." },
    ],
  },
  {
    slug: "docx-to-pdf",
    from: "DOCX",
    to: "PDF",
    group: "documents",
    title: "Convert DOCX to PDF on Linux (Headless LibreOffice & GUI)",
    metaTitle: "Convert DOCX to PDF on Linux Offline",
    description:
      "Convert Word DOCX files to print-accurate PDF on Linux offline using LibreOffice headless mode — or right-click convert in Nautilus with DotMorph.",
    keywords: ["docx to pdf linux", "convert word to pdf ubuntu", "libreoffice headless docx to pdf"],
    cliTool: "LibreOffice (soffice)",
    cliCommand: "libreoffice --headless --convert-to pdf document.docx",
    batchCommand: "libreoffice --headless --convert-to pdf *.docx",
    installUbuntu: "sudo apt install libreoffice-writer",
    installFedora: "sudo dnf install libreoffice-writer",
    installArch: "sudo pacman -S libreoffice-fresh",
    whenToUse: "Turning resumes, proposals, and client Word documents into universal PDFs without opening the full office suite.",
    proTip: "Add --outdir ./pdfs to place all converted PDFs neatly inside a separate folder.",
    faqs: [
      { q: "Does LibreOffice headless work on servers and Wayland?", a: "Yes, --headless requires no GUI window and preserves tables, headers, and styles accurately." },
    ],
  },
  {
    slug: "markdown-to-pdf",
    from: "Markdown",
    to: "PDF",
    group: "documents",
    title: "Convert Markdown (.md) to Clean PDF on Linux",
    metaTitle: "Convert Markdown to PDF on Linux",
    description:
      "Turn READMEs, technical specs, and Markdown notes into nicely typeset PDFs on Linux using Pandoc — or convert in one click with DotMorph.",
    keywords: ["markdown to pdf linux", "pandoc md to pdf ubuntu", "convert readme to pdf linux"],
    cliTool: "Pandoc",
    cliCommand: "pandoc notes.md -o notes.pdf -V geometry:margin=1in",
    batchCommand: 'for f in *.md; do [ -f "$f" ] && pandoc "$f" -o "${f%.md}.pdf" -V geometry:margin=1in; done',
    installUbuntu: "sudo apt install pandoc texlive-latex-base",
    installFedora: "sudo dnf install pandoc texlive-scheme-basic",
    installArch: "sudo pacman -S pandoc texlive-basic",
    whenToUse: "Exporting documentation, developer specs, or Markdown reports into shareable PDFs.",
    proTip: "Install weasyprint and pass --pdf-engine=weasyprint if you prefer CSS-styled HTML-to-PDF output over LaTeX.",
    faqs: [
      { q: "Can Pandoc render GitHub-flavored Markdown tables and code blocks?", a: "Yes, pass -f gfm to enable full GitHub-Flavored Markdown syntax including tables and task lists." },
    ],
  },
  {
    slug: "pptx-to-pdf",
    from: "PPTX",
    to: "PDF",
    group: "documents",
    title: "Convert PowerPoint PPTX to PDF on Linux Offline",
    metaTitle: "Convert PPTX to PDF on Linux",
    description:
      "Export PowerPoint PPTX slide decks to portable PDF on Linux from the terminal or Nautilus right-click with DotMorph.",
    keywords: ["pptx to pdf linux", "convert powerpoint to pdf ubuntu", "libreoffice pptx pdf"],
    cliTool: "LibreOffice (soffice)",
    cliCommand: "libreoffice --headless --convert-to pdf slides.pptx",
    batchCommand: "libreoffice --headless --convert-to pdf *.pptx",
    installUbuntu: "sudo apt install libreoffice-impress",
    installFedora: "sudo dnf install libreoffice-impress",
    installArch: "sudo pacman -S libreoffice-fresh",
    whenToUse: "Sharing presentation slides as clean PDFs so fonts and layouts never break on another computer.",
    proTip: "Install fonts-crosextra-carlito to improve metric compatibility with Calibri slides.",
    faqs: [
      { q: "Can I convert multiple PPTX decks at once?", a: "Yes, libreoffice --headless --convert-to pdf *.pptx processes the whole directory in one pass." },
    ],
  },
  {
    slug: "xlsx-to-csv",
    from: "XLSX",
    to: "CSV",
    group: "documents",
    title: "Convert Excel XLSX to CSV on Linux Offline",
    metaTitle: "Convert XLSX to CSV on Linux",
    description:
      "Convert Excel .xlsx spreadsheets into clean UTF-8 CSV files on Linux offline for Python, SQL, or shell pipelines — or convert via DotMorph.",
    keywords: ["xlsx to csv linux", "convert excel to csv ubuntu", "libreoffice xlsx csv"],
    cliTool: "LibreOffice (soffice)",
    cliCommand: "libreoffice --headless --convert-to csv data.xlsx",
    batchCommand: "libreoffice --headless --convert-to csv *.xlsx",
    installUbuntu: "sudo apt install libreoffice-calc",
    installFedora: "sudo dnf install libreoffice-calc",
    installArch: "sudo pacman -S libreoffice-fresh",
    whenToUse: "Preparing Excel exports for pandas, PostgreSQL COPY, awk, or Git-tracked datasets.",
    proTip: "For multi-sheet workbooks, install xlsx2csv (pipx install xlsx2csv) to export every sheet separately.",
    faqs: [
      { q: "Is this conversion safe for private financial spreadsheets?", a: "Yes, 100% offline processing ensures sensitive numbers never leave your Linux machine." },
    ],
  },
  {
    slug: "epub-to-pdf",
    from: "EPUB",
    to: "PDF",
    group: "documents",
    title: "Convert EPUB to PDF on Linux Offline",
    metaTitle: "Convert EPUB to PDF on Linux Offline",
    description:
      "Convert EPUB e-books into fixed-layout printable PDFs on Linux using Calibre's ebook-convert CLI.",
    keywords: ["epub to pdf linux", "ebook-convert ubuntu", "convert epub to pdf offline linux"],
    cliTool: "Calibre (ebook-convert)",
    cliCommand: "ebook-convert book.epub book.pdf --paper-size a4",
    batchCommand: 'for f in *.epub; do [ -f "$f" ] && ebook-convert "$f" "${f%.epub}.pdf"; done',
    installUbuntu: "sudo apt install calibre",
    installFedora: "sudo dnf install calibre",
    installArch: "sudo pacman -S calibre",
    whenToUse: "Reading technical EPUB books on tablets or annotating them in PDF editors like Xournal++ or Okular.",
    proTip: "Add --pdf-default-font-size 14 --pdf-page-margin-left 36 for comfortable reading margins.",
    dotmorph: false,
    dotmorphNote: "DotMorph doesn't make PDFs from EPUB, but it turns an EPUB into DOCX, Markdown, HTML or plain text with one right-click.",
    faqs: [
      { q: "Does ebook-convert preserve the Table of Contents?", a: "Yes, Calibre embeds clickable PDF bookmarks from the EPUB table of contents automatically." },
    ],
  },

  // ─── VIDEO & AUDIO ─────────────────────────────────────────────────────────
  {
    slug: "mov-to-mp4",
    from: "MOV",
    to: "MP4",
    group: "video-audio",
    title: "Convert MOV to MP4 on Linux (Fast FFmpeg & One-Click)",
    metaTitle: "Convert MOV to MP4 on Linux Offline",
    description:
      "Convert iPhone or macOS QuickTime MOV videos to universal H.264 MP4 on Linux using ffmpeg — instant remux or compressed re-encode, or right-click via DotMorph.",
    keywords: ["mov to mp4 linux", "convert mov to mp4 ubuntu", "ffmpeg mov to mp4"],
    cliTool: "FFmpeg",
    cliCommand: "ffmpeg -i video.mov -c:v libx264 -crf 22 -preset fast -c:a aac -movflags +faststart video.mp4",
    batchCommand: 'for f in *.mov *.MOV; do [ -f "$f" ] && ffmpeg -i "$f" -c:v libx264 -crf 22 -c:a aac "${f%.*}.mp4"; done',
    installUbuntu: "sudo apt install ffmpeg",
    installFedora: "sudo dnf install ffmpeg",
    installArch: "sudo pacman -S ffmpeg",
    whenToUse: "Sharing iPhone/QuickTime recordings on Discord, web pages, Linux players, or Windows without codec issues.",
    proTip: "If the MOV already contains H.264 video, try `-c copy` first for instant 1-second lossless remuxing!",
    faqs: [
      { q: "What does -movflags +faststart do?", a: "It moves the MP4 metadata atom to the start of the file so web browsers can start playing immediately while streaming." },
    ],
  },
  {
    slug: "video-to-gif",
    from: "Video (MP4/WebM)",
    to: "GIF",
    group: "video-audio",
    title: "Convert Video to High-Quality GIF on Linux (Palette Optimized)",
    metaTitle: "Convert MP4 Video to High-Quality GIF on Linux",
    description:
      "Turn screen recordings and MP4 clips into crisp, lightweight animated GIFs for GitHub READMEs on Linux using FFmpeg palettegen — or one-click via DotMorph.",
    keywords: ["video to gif linux", "mp4 to gif ubuntu", "ffmpeg high quality gif palettegen"],
    cliTool: "FFmpeg",
    cliCommand:
      'ffmpeg -i demo.mp4 -vf "fps=15,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0 demo.gif',
    batchCommand:
      'for f in *.mp4; do [ -f "$f" ] && ffmpeg -i "$f" -vf "fps=12,scale=720:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" "${f%.mp4}.gif"; done',
    installUbuntu: "sudo apt install ffmpeg",
    installFedora: "sudo dnf install ffmpeg",
    installArch: "sudo pacman -S ffmpeg",
    whenToUse: "Creating crisp product demos for GitHub READMEs, PR reviews, and documentation.",
    proTip: "Using split + palettegen avoids ugly dithering and cuts GIF artifacts dramatically compared to naive ffmpeg -i in.mp4 out.gif.",
    faqs: [
      { q: "Why is my FFmpeg GIF file so big?", a: "Lower fps=12 and width scale=640:-1 to cut GIF file size in half while keeping UI demos smooth." },
    ],
  },
  {
    slug: "mkv-to-mp4",
    from: "MKV",
    to: "MP4",
    group: "video-audio",
    title: "Convert MKV to MP4 on Linux Instantly (Zero Quality Loss)",
    metaTitle: "Convert MKV to MP4 on Linux Instantly",
    description:
      "Remux OBS Studio MKV recordings to MP4 in seconds on Linux with zero quality loss using ffmpeg -c copy — or one-click via DotMorph.",
    keywords: ["mkv to mp4 linux", "obs mkv to mp4 ubuntu", "ffmpeg remux mkv to mp4"],
    cliTool: "FFmpeg",
    cliCommand: "ffmpeg -i recording.mkv -c copy -movflags +faststart recording.mp4",
    batchCommand: 'for f in *.mkv; do [ -f "$f" ] && ffmpeg -i "$f" -c copy "${f%.mkv}.mp4"; done',
    installUbuntu: "sudo apt install ffmpeg",
    installFedora: "sudo dnf install ffmpeg",
    installArch: "sudo pacman -S ffmpeg",
    whenToUse: "Converting crash-safe OBS MKV screen recordings into editor-friendly MP4 files in under 2 seconds.",
    proTip: "If the audio track is Opus/FLAC and your editor dislikes it, replace -c copy with -c:v copy -c:a aac.",
    faqs: [
      { q: "Does -c copy lose video quality?", a: "Zero loss — it copies the compressed video/audio streams directly into the MP4 container without re-encoding." },
    ],
  },
  {
    slug: "mp4-to-mp3",
    from: "MP4",
    to: "MP3",
    group: "video-audio",
    title: "Extract MP3 Audio from MP4 Video on Linux",
    metaTitle: "Extract MP3 from MP4 Video on Linux Offline",
    description:
      "Extract high-quality MP3 audio tracks from MP4 lectures, podcasts, or talks on Linux offline using FFmpeg or DotMorph.",
    keywords: ["mp4 to mp3 linux", "extract audio from video ubuntu", "ffmpeg mp4 to mp3"],
    cliTool: "FFmpeg",
    cliCommand: "ffmpeg -i video.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3",
    batchCommand: 'for f in *.mp4; do [ -f "$f" ] && ffmpeg -i "$f" -vn -c:a libmp3lame -q:a 2 "${f%.mp4}.mp3"; done',
    installUbuntu: "sudo apt install ffmpeg",
    installFedora: "sudo dnf install ffmpeg",
    installArch: "sudo pacman -S ffmpeg",
    whenToUse: "Turning recorded talks, meetings, or tutorials into portable MP3 audio for listening offline.",
    proTip: "-q:a 2 outputs high-quality ~190 kbps VBR MP3 that sounds transparent to virtually all listeners.",
    faqs: [
      { q: "What does -vn mean in FFmpeg?", a: "-vn stands for 'no video', instructing FFmpeg to skip decoding/encoding video frames for blazing speed." },
    ],
  },
  {
    slug: "flac-to-mp3",
    from: "FLAC",
    to: "MP3",
    group: "video-audio",
    title: "Convert FLAC to 320kbps MP3 on Linux (Keep Tags & Cover Art)",
    metaTitle: "Convert FLAC to MP3 on Linux",
    description:
      "Transcode lossless FLAC albums to high-bitrate MP3 on Linux while preserving ID3 tags and embedded cover art using FFmpeg or DotMorph.",
    keywords: ["flac to mp3 linux", "batch convert flac to mp3 ubuntu", "ffmpeg flac to 320 mp3"],
    cliTool: "FFmpeg",
    cliCommand: "ffmpeg -i track.flac -ab 320k -map_metadata 0 -id3v2_version 3 track.mp3",
    batchCommand: 'for f in *.flac; do [ -f "$f" ] && ffmpeg -i "$f" -ab 320k -map_metadata 0 -id3v2_version 3 "${f%.flac}.mp3"; done',
    installUbuntu: "sudo apt install ffmpeg",
    installFedora: "sudo dnf install ffmpeg",
    installArch: "sudo pacman -S ffmpeg",
    whenToUse: "Shrinking lossless music libraries for phones, car stereos, or portable audio players.",
    proTip: "-map_metadata 0 copies artist, album, track number, and year tags automatically.",
    faqs: [
      { q: "Does FFmpeg keep album cover art when converting FLAC to MP3?", a: "Yes, by default FFmpeg maps embedded picture streams alongside audio and metadata." },
    ],
  },
  {
    slug: "wav-to-mp3",
    from: "WAV",
    to: "MP3",
    group: "video-audio",
    title: "Convert WAV to MP3 on Linux Offline",
    metaTitle: "Convert WAV to MP3 on Linux",
    description:
      "Compress uncompressed WAV voice recordings and studio tracks into compact MP3s on Linux offline using FFmpeg or DotMorph.",
    keywords: ["wav to mp3 linux", "convert wav to mp3 ubuntu", "ffmpeg wav to mp3"],
    cliTool: "FFmpeg",
    cliCommand: "ffmpeg -i voice.wav -c:a libmp3lame -b:a 192k voice.mp3",
    batchCommand: 'for f in *.wav; do [ -f "$f" ] && ffmpeg -i "$f" -c:a libmp3lame -b:a 192k "${f%.wav}.mp3"; done',
    installUbuntu: "sudo apt install ffmpeg",
    installFedora: "sudo dnf install ffmpeg",
    installArch: "sudo pacman -S ffmpeg",
    whenToUse: "Reducing huge 100 MB raw WAV podcast or microphone recordings by 90% before sharing.",
    proTip: "For spoken voice/podcasts, 128k mono (-ac 1 -b:a 128k) cuts file size in half again with crisp voice clarity.",
    faqs: [
      { q: "How much space do I save converting WAV to MP3?", a: "A 192 kbps MP3 is roughly 85–90% smaller than an uncompressed 16-bit 44.1 kHz stereo WAV." },
    ],
  },
];

export function getLinuxConversion(slug: string): LinuxConversionGuide | undefined {
  return linuxConversions.find((c) => c.slug === slug);
}
