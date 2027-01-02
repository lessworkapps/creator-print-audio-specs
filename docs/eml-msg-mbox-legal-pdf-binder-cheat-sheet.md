# EML, Outlook MSG & MBOX Legal Evidence PDF Binder Cheat Sheet

Quick technical reference for attorneys, paralegals, landlords, tax preparers, and small businesses archiving email threads into court-ready, exhibit-indexed PDF binders **offline**.

---

## 1. Common Email Archive Formats

| Format | Origin | Internal Structure | Attachments |
| :--- | :--- | :--- | :--- |
| `.eml` | RFC 5322 (Thunderbird, Apple Mail, Gmail "Download message") | Plain-text headers + MIME multipart body | Base64 MIME parts |
| `.msg` | Microsoft Outlook desktop | OLE2 / CFBF binary compound file | MAPI attachment streams |
| `.mbox` | Google Takeout, Thunderbird, Apple Mail exports | Concatenated RFC 5322 messages delimited by `From ` | Embedded MIME parts |

---

## 2. Exhibit Integrity & Court-Binder Checklist

1. **Preserve Complete Headers**: Retain `From`, `To`, `Cc`, `Date` (with original UTC offset), `Subject`, and `Message-ID` so timestamps cannot be disputed.
2. **Keep Attachments Linked**: Either append printable attachment pages (PDF/JPG/PNG) immediately following the parent email or record original filenames + SHA-256 hashes in an exhibit index.
3. **Apply Sequential Bates Numbers**: Stamp consistent bottom-right exhibit identifiers (e.g., `EX-00001` through `EX-00412`) across every page of the merged binder.
4. **Never Upload Privileged Correspondence**: Sensitive legal, HR, or tax emails should be converted 100% locally on your workstation rather than via free online converters.

---

## 3. Related Offline Tools & Guides

- [MailEvidence Web Studio (Zero-Upload Browser App)](https://lessworkapps.com/mailevidence-web)
- [MailEvidence Studio (Windows 10/11 Offline Binder)](https://lessworkapps.com/mailevidence)
- [Convert Outlook MSG to PDF with Attachments Offline](https://lessworkapps.com/convert-outlook-msg-to-pdf-with-attachments-windows)
- [Convert EML to PDF with Bates Numbering for Discovery](https://lessworkapps.com/convert-eml-to-pdf-bates-numbering-legal-discovery)
- [MBOX to PDF Converter Offline (Takeout & Thunderbird)](https://lessworkapps.com/mbox-to-pdf-converter-offline-windows)
- [Print Emails for Court: Evidence Binder & Index](https://lessworkapps.com/print-emails-for-court-evidence-binder-pdf-index)
