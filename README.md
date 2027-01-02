# Creator Print & Audio Specs (`Etsy` · `Amazon KDP` · `M4B Audiobooks` · `SVG QR` · `Tax & Legal PDF`)

Machine-readable JSON specifications, concise markdown cheat sheets, validated Windows `winget` manifests, and a zero-dependency Node.js CLI calculator for independent creators, bookkeepers, designers, and developers working **100% locally / offline**.

---

## What's Inside

- `specs/etsy-wall-art-ratios.json` — All 6 printable Etsy frame ratios (`2:3`, `3:4`, `4:5`, `11:14`, `ISO`, `1:1`) at `300 DPI` & `240 DPI`, plus listing photo specs (`2700x2025` 4:3 hero, `2400x2400` 1:1 square, `20 MB` cap).
- `specs/kdp-paperback-specs.json` — Amazon KDP spine thickness multipliers (`white`, `cream`, `color_standard`, `color_premium`), `0.125"` bleed rules, `300 DPI` full-wrap cover formula, and 5-tier inside gutter margins (`24`–`828` pages).
- `specs/audiobook-m4b-specs.json` — ACX `9,300 wph` timing baseline, playback speed multipliers (`0.75x`–`2.5x`), AAC-LC M4B bitrate sizing (`64`/`96`/`128 kbps`), PCM workspace estimates, and container metadata tag mapping.
- `specs/dmc-cross-stitch-specs.json` — Standard Aida (`11`–`22 ct`) & Evenweave (`25`–`32 ct` over-2) fabric counts, DMC `8 m` skein stitch yields (`2`-strand & `3`-strand), `3 in` framing margins, and Perler bead pegboard specs (`5 mm` midi / `2.6 mm` mini).
- `specs/qr-code-print-specs.json` — ISO/IEC 18004 10:1 scan-distance sizing rules, quiet-zone minimums (`4` modules), ECC recovery levels (`L`/`M`/`Q`/`H`), and sticker sheet grids (`Avery 5160`, `2×2"`, `A4 24/page`).
- `specs/irs-1099-nec-2026-specs.json` — 2026 Form 1099-NEC `$2,000` OBBBA threshold, `$600` state/prior toggle, `24%` backup withholding, `100`-row IRS IRIS CSV batch cap, and exempt corp override rules.
- `specs/pdf-ua-ada-title-ii-specs.json` — DOJ ADA Title II deadlines (`2026-04-24` / `2027-04-26`), `pdfuaid:part=1`, and 11 structural PDF/UA-1 catalog & stream checks.
- `specs/audio-dtmf-redaction-specs.json` — ITU-T Q.23 DTMF frequency matrix (`697–941 Hz` × `1209–1633 Hz`), `1000 Hz` `-12 dBFS` bleep parameters, and safety-collar padding defaults.
- `winget-manifests/` — Validated `winget-pkgs` v1.6.0 manifests (`PrintPack Studio`, `Audiobook Organizer`) plus `winget install --source msstore` quick commands.
- `docs/` — Printable quick-reference cheat sheets:
  - [Etsy Wall Art 300 DPI & Listing Photo Cheat Sheet](docs/etsy-wall-art-300dpi-cheat-sheet.md)
  - [Amazon KDP Cover, Spine & Gutter Margin Cheat Sheet](docs/kdp-cover-spine-margins-cheat-sheet.md)
  - [Audiobook Length, Bitrate & M4B Cheat Sheet](docs/audiobook-m4b-bitrate-cheat-sheet.md)
  - [DMC Cross-Stitch Fabric Size, Floss Skein & Perler Bead Cheat Sheet](docs/dmc-cross-stitch-fabric-skein-cheat-sheet.md)
  - [SVG Vector QR Code, 300 DPI Sizing & Avery Label Print Cheat Sheet](docs/svg-qr-code-300dpi-avery-print-cheat-sheet.md)
  - [Bank Statement Import Format Cheat Sheet (.qbo / .ofx / Xero CSV)](docs/bank-statement-ofx-qbo-cheat-sheet.md)
  - [True Burned-In PDF Redaction & Verification Cheat Sheet](docs/pdf-true-redaction-verification-cheat-sheet.md)
  - [EML, Outlook MSG & MBOX Legal Evidence PDF Binder Cheat Sheet](docs/eml-msg-mbox-legal-pdf-binder-cheat-sheet.md)
  - [Receipt OCR & IRS Schedule C Excel Ledger Cheat Sheet](docs/receipt-ocr-irs-schedule-c-excel-cheat-sheet.md)
  - [HEIC, Camera RAW & EXIF/GPS Metadata Privacy Cheat Sheet](docs/heic-raw-exif-gps-privacy-cheat-sheet.md)
  - [IRS IRIS 1099-NEC CSV & W-9 Preparation Cheat Sheet (2026)](docs/irs-iris-1099-nec-csv-w9-cheat-sheet.md)
  - [PDF/UA-1 & DOJ ADA Title II (April 2027) Accessibility Cheat Sheet](docs/pdf-ua-ada-title-ii-2027-cheat-sheet.md)
  - [Audio DTMF Keypad Tone & Call Recording PII Redaction Cheat Sheet](docs/audio-dtmf-pii-redaction-cheat-sheet.md)
- `scripts/calc.mjs` — Zero-dependency Node ESM calculator & CLI.

---

## Quick CLI Usage (Node 18+)

```bash
# Calculate a 6x9" KDP paperback cover (180 white pages)
node scripts/calc.mjs kdp --trimWidthIn 6 --trimHeightIn 9 --pageCount 180 --paperType white

# Check effective DPI & aspect crop for a 4800x7200 px Etsy artwork on a 16x24" frame
node scripts/calc.mjs etsy --widthPx 4800 --heightPx 7200 --frameWidthIn 16 --frameHeightIn 24

# Compare 10h 30m book size: 64 kbps AAC M4B vs 192 kbps MP3 folder + 1.5x speed runtime
node scripts/calc.mjs audiobook --totalMinutes 630 --m4bKbps 64 --sourceMp3Kbps 192 --speed 1.5

# Estimate 140x140 stitch finished size, framing cut, and DMC skeins on 14-ct Aida
node scripts/calc.mjs stitch --widthStitches 140 --heightStitches 140 --fabricId aida-14 --strands 2

# Calculate minimum printed QR code size & 300 DPI pixels for 30 cm scan distance with center logo
node scripts/calc.mjs qr --scanDistanceCm 30 --dpi 300 --hasCenterLogo true

# Check 2026 Form 1099-NEC $2,000 OBBBA reportability & 24% backup withholding
node scripts/calc.mjs nec1099 --amountUsd 2450 --taxClass individual --hasValidTin false

# Look up ITU-T Q.23 DTMF frequency pair & 40ms Goertzel sample window for keypad digit '5'
node scripts/calc.mjs dtmf --key 5 --sampleRate 48000 --windowMs 40
```

Run tests:

```bash
node tests/test_specs.mjs
```

---

## Official Windows 10/11 Offline Desktop Apps (Microsoft Store Signed)

Install directly via Microsoft Store or `winget install --source msstore` (zero SmartScreen prompt, 100% local processing, no subscriptions):

| Desktop App | Task | Free Tier / One-Time Pro | `winget` / Microsoft Store |
| :--- | :--- | :--- | :--- |
| **Audiobook Organizer** | MP3/FLAC/M4A/WAV → chaptered M4B + cover art | Free 30 min / $9.99 once | `winget install --id 9NF51V97PZM8 --source msstore` · [Store](https://apps.microsoft.com/detail/9NF51V97PZM8) · [Web Studio (Mac/Win)](https://lessworkapps.com/audiobook-web) |
| **StatementSheet Studio** | Bank statement PDF → Excel, CSV, QBO & OFX + OCR | Free 3 pages / $19.99 once | `winget install --id 9NP22M9GL8FP --source msstore` · [Store](https://apps.microsoft.com/detail/9NP22M9GL8FP) |
| **RedactPDF Studio** | Permanent burned-in PDF redaction & Bates stamp | Free 2 pages / $19.99 once | `winget install --id 9PJ59NVVPS5R --source msstore` · [Store](https://apps.microsoft.com/detail/9PJ59NVVPS5R) |
| **LocalPDF Studio** | Offline PDF merge, split, compress & AES-256 | Free trial / $9.99 once | `winget install --id 9N24GJ06W2HK --source msstore` · [Store](https://apps.microsoft.com/detail/9N24GJ06W2HK) |
| **PrintPack Studio** | 1 artwork → 6 Etsy 300 DPI ratios & <20 MB ZIPs | Free 2:3 ratio / $9.99 once | `winget install --id 9N75V2LBZBBQ --source msstore` · [Store](https://apps.microsoft.com/detail/9N75V2LBZBBQ) |
| **HEIC & RAW Batch Studio** | Batch HEIC/RAW → JPG, PNG, WebP, PDF & strip GPS/EXIF | Free 10 photos / $9.99 once | `winget install --id 9PCX017V6ZHG --source msstore` · [Store](https://apps.microsoft.com/detail/9PCX017V6ZHG) |

See [`winget-manifests/README.md`](winget-manifests/README.md) for direct MSI/ZIP community manifests (`v1.6.0`).

---

## Free Zero-Upload Browser Extensions

| Extension | Purpose | Store Listings |
| :--- | :--- | :--- |
| **StaticQR — Offline SVG & Wi-Fi QR** | Instant active-tab & Wi-Fi QR codes as pure SVG / 1024px PNG | [Edge](https://microsoftedge.microsoft.com/addons/detail/lpnjeclpfoplniigaoddfihgfffpkbok) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/staticqr-svg-qr-generator/) · [Web Studio](https://qr.lessworkapps.com/) |
| **ChatPrint Export** | Save ChatGPT/Claude/Gemini/DeepSeek to clean PDF & Markdown | [Edge](https://microsoftedge.microsoft.com/addons/detail/cicemeajmkeaeajhkjgjnlgpilfeppgj) · [Firefox](https://addons.mozilla.org/addon/chatprint-export/) |
| **TableSnap** | Export HTML & ARIA web tables to real Excel (`.xlsx`) & CSV | [Edge](https://microsoftedge.microsoft.com/addons/detail/pchgkammcmlfhhkedgkjpjcjhejoifnd) · [Firefox](https://addons.mozilla.org/addon/tablesnap-excel-csv/) |
| **SnapBatch** | Bulk image/SVG downloader & local WebP→PNG/JPG ZIP packer | [Edge](https://microsoftedge.microsoft.com/addons/detail/akigbdmbmpkbmkgookflofkfleneecnj) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/snapbatch-image-downloader/) |
| **Etsy Tag & Print Size Helper** | Inspect Etsy listing tags, prices & 300 DPI ratio targets | [Edge](https://microsoftedge.microsoft.com/addons/detail/ccmehhckcpngogbokhecdpdmjjealoch) · [Chrome](https://chromewebstore.google.com/detail/etsy-tag-print-size-helpe/mbjhmckkdbdfclchbkfjppbjiclmalep) · [Firefox](https://addons.mozilla.org/addon/etsy-tag-print-size-helper/) |
| **KDP Cover Spine & Margin Calculator** | Instant paperback spine width, bleed & gutter math | [Edge](https://microsoftedge.microsoft.com/addons/detail/ljfpbjkfeciolgendinfemgnbokpifme) · [Chrome](https://chromewebstore.google.com/detail/kdp-cover-spine-margin-ca/ihmbilpeiplddeanjmcgnhlchdglndja) · [Firefox](https://addons.mozilla.org/addon/kdp-spine-margin-calculator/) |

---

## Free Browser-Local Interactive Calculators

| Creator Task | Free Online Tool | Related Workflow App |
| :--- | :--- | :--- |
| Generate permanent SVG & Avery label PDF QR codes | [StaticQR Studio](https://qr.lessworkapps.com/svg-qr-code-generator) | [Avery Label Sheet PDF](https://qr.lessworkapps.com/printable-qr-code-label-sheet-pdf) |
| Check Etsy 300 DPI print sizes & ratios | [300 DPI Print Size Calculator](https://lessworkapps.com/300-dpi-print-size-calculator) | [PrintPack Studio](https://lessworkapps.com/printpack-web) |
| Preview Etsy 4:3 search vs 1:1 mobile crops | [Etsy Listing Image Crop Checker](https://lessworkapps.com/etsy-listing-image-crop-checker) | [FrameMockup Studio](https://lessworkapps.com/framemockup) |
| Calculate KDP spine width & cover pixels | [KDP Cover Size Calculator](https://lessworkapps.com/kdp-cover-size-calculator) | [PuzzlePack Studio](https://lessworkapps.com/puzzlepack) |
| Generate free KDP Sudoku practice pages | [Free KDP Sudoku Generator](https://lessworkapps.com/free-kdp-sudoku-generator) | [PuzzlePack Studio](https://lessworkapps.com/puzzlepack) |
| Estimate audiobook speed & M4B size | [Audiobook Length & M4B Calculator](https://lessworkapps.com/audiobook-length-bitrate-calculator) | [Audiobook Web Studio (Mac/Win)](https://lessworkapps.com/audiobook-web) · [Desktop](https://lessworkapps.com/audiobook) |
| Size cross-stitch fabric & DMC floss skeins | [DMC Cross-Stitch Floss Calculator](https://lessworkapps.com/dmc-cross-stitch-floss-skein-calculator) | [StitchGrid Studio](https://lessworkapps.com/stitchgrid) |
| Convert bank statement PDFs to Excel/QBO (zero upload) | [StatementSheet Web Studio](https://lessworkapps.com/statementsheet-web) | [StatementSheet Desktop](https://lessworkapps.com/statementsheet) |
| Scan receipts/invoices to Excel/Schedule C (zero upload) | [ReceiptSheet Web Studio](https://lessworkapps.com/receiptledger-web) | [ReceiptSheet Desktop](https://lessworkapps.com/receiptledger) |
| Permanently redact PDFs in browser (zero upload) | [RedactPDF Web Studio](https://lessworkapps.com/redactpdf-web) | [RedactPDF Desktop](https://lessworkapps.com/redactpdf) |
| Convert EML/MSG/MBOX emails to court PDF binders | [MailEvidence Web Studio](https://lessworkapps.com/mailevidence-web) | [MSG to PDF Guide](https://lessworkapps.com/convert-outlook-msg-to-pdf-with-attachments-windows) |
| Extract W-9 PDFs & build 100-row 2026 1099-NEC CSVs | [W9Sheet Web Studio](https://lessworkapps.com/w9sheet-web) | [IRS IRIS Error Guide](https://lessworkapps.com/irs-iris-1099-nec-csv-upload-errors-leading-zeros-excel) |
| Audit PDFs for PDF/UA-1 & ADA Title II (April 2027) | [TagFixPDF Web Studio](https://lessworkapps.com/tagfixpdf-web) | [ADA Title II Checklist](https://lessworkapps.com/ada-title-ii-april-2027-pdf-accessibility-checklist) |
| Bleep card numbers & DTMF keypad tones in audio | [RedactAudio Web Studio](https://lessworkapps.com/redactaudio-web) | [DTMF Redaction Guide](https://lessworkapps.com/bleep-credit-card-numbers-dtmf-tones-call-recording-offline) |
| Convert HEIC/RAW & strip GPS EXIF offline | [HEIC & RAW Batch Studio](https://lessworkapps.com/heicbatch) | [Strip EXIF Guide](https://lessworkapps.com/remove-gps-location-exif-from-photos-windows) |

---

## License

MIT © 2026 [Lesswork Apps](https://lessworkapps.com/)
