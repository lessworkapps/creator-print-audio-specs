# IRS IRIS 1099-NEC CSV & W-9 Preparation Cheat Sheet (2026 Tax Year)

Quick reference for generating error-free Form 1099-NEC CSV uploads for the **free IRS IRIS Taxpayer Portal** (due **February 1, 2027** for 2026 payments).

## Core 2026 Rules
- **Federal Reporting Threshold:** `$2,000` (2026 OBBBA default). Keep a `$600` toggle for prior-year corrections and non-conforming states.
- **CSV Batch Cap:** Maximum **100 records per uploaded CSV file**.
- **Encoding:** Plain **UTF-8 without BOM** (`0xEF 0xBB 0xBF` stripped).
- **Amounts:** Plain decimal numbers (`2450.00`) — never include `$` or thousands commas.
- **Backup Withholding Alert:** Missing/invalid 9-digit TIN on a reportable vendor triggers **24%** federal backup withholding risk.

## 5 Excel Traps to Avoid
1. Opening a CSV directly in Excel strips leading zeros from 9-digit SSNs/EINs (`012345678` -> `12345678`).
2. East Coast 5-digit ZIP codes (`02138`, `07030`) get truncated to 4 digits (`2138`, `7030`).
3. Excel's default CSV export writes ANSI/Windows-1252 or UTF-8 BOM headers.
4. For Sole Proprietors / Single-Member LLCs, use **Line 1** (legal individual name) as primary name, keeping DBA on **Line 2**.
5. C-Corps & S-Corps are exempt **except** for legal and medical/health care service payments.

## Zero-Upload Browser & Desktop Tool
- **W9Sheet Web Builder:** https://lessworkapps.com/w9sheet-web
- **Full Error Guide:** https://lessworkapps.com/irs-iris-1099-nec-csv-upload-errors-leading-zeros-excel
