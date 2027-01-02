# PDF/UA-1 & DOJ ADA Title II (April 2027) Accessibility Cheat Sheet

Quick structural checklist for auditing and preparing public-entity, university, and agency PDFs ahead of the **April 26, 2027** DOJ ADA Title II deadline (smaller public entities <50k & special districts; larger entities >=50k had April 24, 2026).

## 11 Structural PDF/UA-1 & WCAG 2.2 Checks
1. **Document Title (`/Title`)** — Human-readable title (not raw `.pdf` filename).
2. **Display Document Title (`/DisplayDocTitle true`)** — Inside `/ViewerPreferences`.
3. **Primary Language (`/Lang`)** — Valid BCP-47 tag (e.g. `en-US`; watch for octal escapes like `en\055US`).
4. **Marked PDF Flag (`/MarkInfo << /Marked true >>`)**.
5. **Structure Tree (`/StructTreeRoot`)** + `/ParentTree`.
6. **Marked Content (`BDC` / `EMC` / `/MCID`)** wrapping page streams.
7. **Tab Order (`/Tabs /S`)** on every page (follow structure order).
8. **Navigation Bookmarks (`/Outlines`)** for keyboard navigation.
9. **Figure Alternative Text (`/Figure /Alt`)** for every embedded image.
10. **PDF/UA-1 XMP Packet** (`pdfuaid:part>1<` + `dc:title`).
11. **Assistive-Tech Extraction Allowed** (not encrypted/blocked).

## Zero-Upload Browser Auditor
- **TagFixPDF Web Auditor (Free Unlimited Audits):** https://lessworkapps.com/tagfixpdf-web
- **Full April 2027 Checklist:** https://lessworkapps.com/ada-title-ii-april-2027-pdf-accessibility-checklist
