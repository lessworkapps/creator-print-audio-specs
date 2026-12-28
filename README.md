# Creator Print & Audio Specs (`Etsy` · `Amazon KDP` · `M4B Audiobooks`)

Machine-readable JSON specifications, concise markdown cheat sheets, and a zero-dependency Node.js CLI calculator for independent creators publishing printable wall art on Etsy, paperback puzzle/low-content books on Amazon KDP, and chaptered M4B audiobooks.

---

## What's Inside

- `specs/etsy-wall-art-ratios.json` — All 6 printable Etsy frame ratios (`2:3`, `3:4`, `4:5`, `11:14`, `ISO`, `1:1`) at `300 DPI` & `240 DPI`, plus listing photo specs (`2700x2025` 4:3 hero, `2400x2400` 1:1 square, `20 MB` cap).
- `specs/kdp-paperback-specs.json` — Amazon KDP spine thickness multipliers (`white`, `cream`, `color_standard`, `color_premium`), `0.125"` bleed rules, `300 DPI` full-wrap cover formula, and 5-tier inside gutter margins (`24`–`828` pages).
- `specs/audiobook-m4b-specs.json` — ACX `9,300 wph` timing baseline, playback speed multipliers (`0.75x`–`2.5x`), AAC-LC M4B bitrate sizing (`64`/`96`/`128 kbps`), PCM workspace estimates, and container metadata tag mapping.
- `specs/dmc-cross-stitch-specs.json` — Standard Aida (`11`–`22 ct`) & Evenweave (`25`–`32 ct` over-2) fabric counts, DMC `8 m` skein stitch yields (`2`-strand & `3`-strand), `3 in` framing margins, and Perler bead pegboard specs (`5 mm` midi / `2.6 mm` mini).
- `docs/` — Printable quick-reference guides:
  - [Etsy Wall Art 300 DPI & Listing Photo Cheat Sheet](docs/etsy-wall-art-300dpi-cheat-sheet.md)
  - [Amazon KDP Cover, Spine & Gutter Margin Cheat Sheet](docs/kdp-cover-spine-margins-cheat-sheet.md)
  - [Audiobook Length, Bitrate & M4B Cheat Sheet](docs/audiobook-m4b-bitrate-cheat-sheet.md)
  - [DMC Cross-Stitch Fabric Size, Floss Skein & Perler Bead Cheat Sheet](docs/dmc-cross-stitch-fabric-skein-cheat-sheet.md)
  - [Bank Statement Import Format Cheat Sheet (.qbo / .ofx / Xero CSV)](docs/bank-statement-ofx-qbo-cheat-sheet.md)
  - [True Burned-In PDF Redaction & Verification Cheat Sheet](docs/pdf-true-redaction-verification-cheat-sheet.md)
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
```

Run tests:

```bash
node tests/test_specs.mjs
```

---

## Free Browser-Local Interactive Calculators

If you prefer visual sliders, drag-and-drop image pixel reading, or live canvas previews (100% browser-local with zero file uploads), try the web tools powered by these specs:

| Creator Task | Free Online Tool | Related Workflow App |
| :--- | :--- | :--- |
| Check Etsy 300 DPI print sizes & ratios | [300 DPI Print Size Calculator](https://lessworkapps.com/300-dpi-print-size-calculator) | [PrintPack Studio](https://lessworkapps.com/printpack-web) |
| Preview Etsy 4:3 search vs 1:1 mobile crops | [Etsy Listing Image Crop Checker](https://lessworkapps.com/etsy-listing-image-crop-checker) | [FrameMockup Studio](https://lessworkapps.com/framemockup) |
| Calculate KDP spine width & cover pixels | [KDP Cover Size Calculator](https://lessworkapps.com/kdp-cover-size-calculator) | [PuzzlePack Studio](https://lessworkapps.com/puzzlepack) |
| Generate free KDP Sudoku practice pages | [Free KDP Sudoku Generator](https://lessworkapps.com/free-kdp-sudoku-generator) | [PuzzlePack Studio](https://lessworkapps.com/puzzlepack) |
| Estimate audiobook speed & M4B size | [Audiobook Length & M4B Calculator](https://lessworkapps.com/audiobook-length-bitrate-calculator) | [Audiobook Organizer](https://lessworkapps.com/audiobook) |
| Size cross-stitch fabric & DMC floss skeins | [DMC Cross-Stitch Floss Calculator](https://lessworkapps.com/dmc-cross-stitch-floss-skein-calculator) | [StitchGrid Studio](https://lessworkapps.com/stitchgrid) |
| Remove confetti stitches from photo patterns | [Confetti Stitch Cleanup Guide](https://lessworkapps.com/remove-confetti-stitches-cross-stitch-pattern) | [StitchGrid Studio](https://lessworkapps.com/stitchgrid) |
| Convert bank statement PDFs to Excel/QBO (zero upload) | [StatementSheet Web Studio](https://lessworkapps.com/statementsheet-web) | [StatementSheet Desktop](https://lessworkapps.com/statementsheet) |
| Permanently redact PDFs in browser (zero upload) | [RedactPDF Web Studio](https://lessworkapps.com/redactpdf-web) | [RedactPDF Desktop](https://lessworkapps.com/redactpdf) |
| Merge, split & compress PDFs offline on Windows | [Merge PDF Offline Guide](https://lessworkapps.com/merge-pdf-offline-windows) | [LocalPDF Studio](https://lessworkapps.com/localpdf) |

---

## License

MIT © 2026 [Lesswork Apps](https://lessworkapps.com/)
