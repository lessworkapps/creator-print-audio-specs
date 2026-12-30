# SVG Vector QR Code, 300 DPI Sizing & Avery Label Print Cheat Sheet

Reference guide for packaging designers, Etsy sellers, print shops, and small businesses generating **permanent static QR codes** (direct URL / Wi-Fi / vCard encoded into ISO/IEC 18004 geometry — zero dynamic redirect subscriptions).

---

## 1. The 10:1 Scanning Distance & 300 DPI Table

| Print Use Case | Typical Scan Distance | Min. Print Size | Min. Raster Pixels @ 300 DPI | Recommended Format |
| :--- | :--- | :--- | :--- | :--- |
| Business card / cosmetics jar | 15–20 cm (6–8") | **2.0 cm (0.8")** | 236 × 236 px | Pure Vector SVG |
| Product box / Etsy insert card | 25–30 cm (10–12") | **2.5–3.0 cm (1.0–1.2")** | 295–354 px | Pure Vector SVG |
| Menu / table tent / flyer | 40–60 cm (16–24") | **4.0–6.0 cm (1.6–2.4")** | 472–709 px | Vector SVG or 1024px PNG |
| A3 / 18×24" wall poster | 1.0–1.5 m (3–5 ft) | **10–15 cm (4–6")** | 1181–1772 px | Pure Vector SVG |
| Storefront banner / signage | 2.0–3.0 m (6–10 ft) | **20–30 cm (8–12")** | Vector SVG required | Pure Vector SVG |

> Compute exact dimensions from CLI: `node scripts/calc.mjs qr --scanDistanceCm 30 --dpi 300 --hasCenterLogo true`

---

## 2. Pre-Press Rules (Zero Scan Failures)

- **Quiet Zone**: Preserve at least **4 modules** of clean white/light margin on all 4 sides.
- **CMYK Black**: In Adobe Illustrator or InDesign, convert dark modules to **`C=0 M=0 Y=0 K=100`** (avoid 4-ink rich black blur on small 2 cm codes).
- **Error Correction (ECC)**: Use **`M` (15%)** for clean URLs (chunkier dots on textured stock) and **`H` (30%)** whenever embedding a center logo or monogram (bump print width up by `+20%`).
- **Printer Scale**: For sticker sheets, always print at **`100% / Actual Size`** — never "Fit to Page".

---

## 3. Supported Sticker Sheet Grids (Vector PDF 1.4)

| Template | Paper Size | Grid | Labels / Page |
| :--- | :--- | :--- | :---: |
| Avery 5160 compatible | US Letter (8.5 × 11") | 3 × 10 | **30** |
| 2×2" Square Stickers | US Letter (8.5 × 11") | 3 × 4 | **12** |
| A4 Retail Grid | A4 (210 × 297 mm) | 3 × 8 | **24** |

---

## 4. Free Browser-Local Generators & Guides (Zero Uploads, Never Expires)

- [Vector SVG QR Code Generator](https://qr.lessworkapps.com/svg-qr-code-generator)
- [Printable Avery 5160, 2×2" & A4 QR Label Sheet PDF](https://qr.lessworkapps.com/printable-qr-code-label-sheet-pdf)
- [Bulk CSV → SVG/PNG ZIP Generator (100 Free / 1,000 Pro)](https://qr.lessworkapps.com/bulk-qr-code-generator)
- [SVG QR Codes for Illustrator, InDesign & Canva Print](https://qr.lessworkapps.com/illustrator-canva-svg-qr-code-print-guide)
- [Batch-Print QR Codes on Avery Sticker Sheets](https://qr.lessworkapps.com/avery-label-sheet-bulk-qr-code-printing)
- [QR Code Minimum Print Size & 300 DPI Packaging Chart](https://qr.lessworkapps.com/qr-code-minimum-print-size-300-dpi-guide)
