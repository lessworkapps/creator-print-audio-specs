# HEIC, Camera RAW & EXIF/GPS Metadata Privacy Cheat Sheet

Quick reference for photographers, e-commerce sellers, journalists, and privacy-conscious users batch-converting modern camera photos to standard sRGB JPG/PNG/PDF **offline** while stripping sensitive location and device metadata.

---

## 1. Sensitive Metadata Tags to Strip Before Sharing

| Metadata Group | Example Fields | Privacy Risk |
| :--- | :--- | :--- |
| **GPS IFD** | `GPSLatitude`, `GPSLongitude`, `GPSAltitude`, `GPSTimeStamp` | Reveals exact home, studio, warehouse, or client address |
| **Device Identity** | `Make`, `Model`, `BodySerialNumber`, `LensSerialNumber` | Links multiple uploads to the same physical camera |
| **Edit History / XMP** | `Software`, `History`, `CreatorTool`, embedded thumbnails | Can expose uncropped originals or internal folder paths |
| **Timestamps** | `DateTimeOriginal`, `CreateDate`, `OffsetTimeOriginal` | Reveals when a photo was captured |

---

## 2. Common Source Formats & Output Targets

| Source Format | Typical Source | Recommended Export Target |
| :--- | :--- | :--- |
| `.heic` / `.heif` | iPhone & iPad photos (HEVC container) | sRGB `.jpg` (q90–95) or `.png` for universal web/Windows support |
| `.cr2` / `.cr3` | Canon DSLR / Mirrorless RAW | sRGB `.jpg` or 3×4 printable contact sheet `.pdf` |
| `.nef` / `.nrw` | Nikon RAW | sRGB `.jpg` / contact sheet `.pdf` |
| `.arw` | Sony Alpha RAW | sRGB `.jpg` / contact sheet `.pdf` |
| `.dng` | Adobe Digital Negative / Android ProRAW | sRGB `.jpg` / contact sheet `.pdf` |

---

## 3. Related Offline Windows Guides & Tools

- [HEIC & RAW Batch Studio (Windows 10/11)](https://lessworkapps.com/heicbatch)
- [Convert iPhone HEIC to JPG Offline on Windows](https://lessworkapps.com/convert-heic-to-jpg-offline-windows)
- [Remove GPS Location & EXIF Metadata from Photos](https://lessworkapps.com/remove-gps-location-exif-from-photos-windows)
- [Batch Convert Camera RAW (CR2/CR3/NEF/ARW/DNG) to JPG](https://lessworkapps.com/batch-convert-raw-cr2-nef-arw-dng-to-jpg-windows)
- [Create Printable 3×4 PDF Contact Sheets Offline](https://lessworkapps.com/heic-to-pdf-contact-sheet-offline-windows)
