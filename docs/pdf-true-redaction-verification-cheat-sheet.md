# True Burned-In PDF Redaction & Verification Cheat Sheet

Quick technical reference for permanently erasing sensitive PII (SSN, EIN/Tax ID, Email, Phone, Card/Account numbers) from PDFs locally—with zero hidden text layers, zero surviving metadata, and zero cloud uploads.

---

## 1. Fake Overlay Boxes vs. True Burned-In Redaction

| Method | Visual Result | Hidden Text (`Ctrl+F` / `pdftotext`) | Safe for Legal / Tax / HR? |
| :--- | :--- | :--- | :--- |
| Drawing a black rectangle / highlight | Looks blacked out | **Still extractable & copy-pasteable** | **No** |
| Saving edited Word / Preview annotation | Looks covered | **Shape removable; metadata intact** | **No** |
| **Rasterized burned-in image-only PDF** | Solid opaque pixels | **Zero surviving text stream** | **Yes** |

---

## 2. Clean Image-Only PDF Output Architecture

To guarantee irreversible redaction without server uploads:

1. **Render page to RGB pixels** at `150 DPI` (screen/standard proof) or `300 DPI` (print-ready discovery exhibits).
   - US Letter (`8.5 x 11 in` = `612 x 792 pt`):
     - `150 DPI` = `1275 x 1650 px`
     - `300 DPI` = `2550 x 3300 px`
   - A4 (`8.27 x 11.69 in` = `595 x 842 pt`):
     - `150 DPI` = `1240 x 1754 px`
     - `300 DPI` = `2480 x 3508 px`
2. **Paint solid opaque redaction blocks** (`#000000`, `alpha = 255`) directly over the rendered pixel array before JPEG/PNG encoding (diagonal watermarks placed *behind* redaction boxes; Bates stamps placed in clear page corners).
3. **Rebuild minimal PDF 1.4 binary** containing **only**:
   - `/Type /XObject /Subtype /Image /Filter /DCTDecode /ColorSpace /DeviceRGB`
   - `q W 0 0 H 0 0 cm /Im0 Do Q` page content stream
   - Explicitly scrubbed empty `/Info` dictionary:
     ```text
     << /Producer () /Creator () /Author () /Title () /Subject () /Keywords () >>
     ```
   - **Zero** `/Font` dictionaries, **zero** text operators (`Tj`, `TJ`), and **zero** XMP `/Metadata` streams.

---

## 3. Standard Auto-PII Detection Regexes

| Category | Pattern Notes | Masked Preview Format |
| :--- | :--- | :--- |
| **SSN** | `\b\d{3}-\d{2}-\d{4}\b` | `***-**-6789` |
| **EIN / Tax ID** | `\b\d{2}-\d{7}\b` | `**-***6789` |
| **Email** | `\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b` | `j***@company.com` |
| **Phone** | US/Intl formats (`+1`, `(415) 555-0198`, `+44`, `0xx-xxxx-xxxx`) | `***-0198` |
| **Card / Account** | 16-digit cards, `Account`/`Acct`/`Routing`/`IBAN` tokens | `***-7744` or `DE** **** 3000` |

> Never write raw matched PII strings into logs, console output, or Audit Log CSV files.

---

## 4. Zero-Leak Audit Log CSV Schema

Save as **UTF-8 with BOM (`utf-8-sig`)**:

```csv
File,Page,Category,Label,Bates Number,Redaction Mode
Exhibit-Packet.pdf,1,SSN,REDACTED,EXH-0001,Burned-in raster (no text layer)
Exhibit-Packet.pdf,1,EIN / Tax ID,REDACTED,EXH-0001,Burned-in raster (no text layer)
Exhibit-Packet.pdf,2,Card / Account,REDACTED,EXH-0002,Burned-in raster (no text layer)
```

---

## 5. 30-Second Redaction Verification Checklist

1. **Search test:** Open exported PDF and press `Ctrl+F` / `Cmd+F` for a redacted SSN, email, or name -> must return `0 matches`.
2. **Select-all test:** Press `Ctrl+A` / `Cmd+A` then copy -> clipboard must remain empty.
3. **CLI extraction test:**
   ```bash
   pdftotext redacted.pdf - | wc -c
   # Expected: 0 (or form-feed page breaks only)
   ```
4. **Metadata test:** Inspect `File -> Properties` (or `pdfinfo redacted.pdf`) -> `Author`, `Title`, `Subject`, `Keywords`, `Creator`, and `Producer` must be blank.

---

## Free Tools & Guides

- **[RedactPDF Web Studio (Zero-Upload Browser App)](https://lessworkapps.com/redactpdf-web)** — Client-side Auto-PII scan, drag-to-redact boxes, burned-in zero-text PDF export, Bates numbering & Audit Log CSV on Mac, Windows & Chromebook.
- **[RedactPDF Studio (Windows 10/11 Desktop App)](https://lessworkapps.com/redactpdf)** — Adds offline AES-256 PDF password encryption using the same license key ([Microsoft Store](https://apps.microsoft.com/detail/9PJ59NVVPS5R)).
- Guides: [Redact a PDF in Your Browser Without Uploading](https://lessworkapps.com/redact-pdf-in-browser-without-uploading) · [Permanently Black Out Text in a PDF](https://lessworkapps.com/permanently-black-out-text-in-pdf) · [Redact PDFs on Mac & Windows Without Acrobat](https://lessworkapps.com/redact-pdf-on-mac-and-windows-zero-upload)
