# Bank Statement Import Format Cheat Sheet (`.qbo` / `.ofx` / Xero CSV / Excel Reconciliation)

Quick technical reference for converting checking and credit-card PDF statements into validated accounting import files offline—with zero cloud uploads.

---

## 1. QuickBooks WebConnect (`.qbo`) & OFX 1.02 SGML

QuickBooks Desktop & QuickBooks Online accept **OFX 1.02 SGML** wrapped with a WebConnect header:

```text
OFXHEADER:100
DATA:OFXSGML
VERSION:102
SECURITY:NONE
ENCODING:USASCII
CHARSET:1252
COMPRESSION:NONE
OLDFILEUID:NONE
NEWFILEUID:NONE
```

Required tags inside `<SIGNONMSGSRSV1>` and `<BANKMSGSRSV1>`:

| Tag | Notes |
| :--- | :--- |
| `<INTU.BID>2430` | Required for `.qbo` (omit for generic `.ofx`). |
| `<CURDEF>` | 3-letter ISO currency code (`USD`, `GBP`, `EUR`). |
| `<DTSTART>` / `<DTEND>` | `YYYYMMDD` statement coverage bounds. |
| `<TRNTYPE>` | `CREDIT` (amount >= 0) or `DEBIT` (amount < 0). |
| `<DTPOSTED>` | `YYYYMMDD` posting date. |
| `<TRNAMT>` | Signed decimal amount (`-45.50` or `1200.00`). |
| `<FITID>` | Deterministic unique ID (e.g., first 20 hex chars of `SHA-1(index\|date\|amount\|desc)`) to prevent duplicates on re-import. |
| `<NAME>` | XML-escaped payee name (truncated to `<= 32` characters). |
| `<MEMO>` | XML-escaped full description (truncated to `<= 250` characters). |
| `<LEDGERBAL><BALAMT>` | Closing statement balance (`YYYYMMDD` in `<DTASOF>`). |

---

## 2. Xero Bank Statement CSV Schema

Save as **UTF-8 with BOM (`utf-8-sig`)** with exact header row:

```csv
*Date,*Amount,Payee,Description,Reference,Check Number
2026-01-05,2500.00,PAYROLL DEPOSIT ACME CORP,PAYROLL DEPOSIT ACME CORP,statement_jan2026.pdf,
2026-01-12,-1200.00,OFFICE RENT PAYMENT,OFFICE RENT PAYMENT,statement_jan2026.pdf,
```

- Positive amounts = money received (credits / deposits).
- Negative amounts = money spent (debits / withdrawals).

---

## 3. Penny-Exact Balance Verification Formula (Excel)

Use `Decimal` arithmetic (`ROUND_HALF_UP`) in code, and embed live row checks in Excel (`F` = Balance, `E` = Signed Amount):

```excel
=IF(AND(ISNUMBER(F3),ISNUMBER(F2)),IF(ABS(ROUND(F2+E3-F3,2))<=0.015,"OK","CHECK"),"")
```

Flag any row returning `"CHECK"` against the rendered source PDF page before importing into accounting software.

---

## 4. Common Date & Currency Edge Cases

- **`MM/DD` without year (Chase-style):** If the statement period ends in **January**, roll **December** rows back by 1 year (`end_year - 1`).
- **Parentheses & trailing signs:** `(45.00)`, `45.00-`, and `45.00 DR` all denote negative outflows (`-45.00`).
- **Credit cards:** Positive line items are typically purchases (negate unless description indicates `payment`, `refund`, `credit`, `return`, or `cashback`).

---

## Related Local-First Utilities

- **[StatementSheet Web Studio (Zero-Upload Browser App)](https://lessworkapps.com/statementsheet-web)** — Convert bank & credit card statement PDFs to formula-backed Excel (`.xlsx`), CSV, QuickBooks `.qbo`, OFX & Xero right in your browser on Mac, Windows & Chromebook.
- **[StatementSheet Studio (Windows Desktop)](https://lessworkapps.com/statementsheet)** — Offline bank statement PDF converter with live balance checks and built-in Windows OCR for scanned PDFs.
- **[RedactPDF Web Studio](https://lessworkapps.com/redactpdf-web)** — Permanently burn out SSNs, EINs, and account numbers from statements before sharing (zero uploads).
- **[LocalPDF Studio](https://lessworkapps.com/localpdf)** — Offline PDF merge, split, compress, PDF-to-image, and AES-256 encryption/metadata scrubbing for Windows 10/11.
- Guides: [Bank Statement PDF to Excel Offline](https://lessworkapps.com/bank-statement-pdf-to-excel-offline) · [PDF to QuickBooks (.qbo)](https://lessworkapps.com/convert-pdf-bank-statement-to-qbo-quickbooks) · [Merge PDFs Offline on Windows](https://lessworkapps.com/merge-pdf-offline-windows)
