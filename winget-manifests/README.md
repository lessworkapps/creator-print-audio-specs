# Winget Manifests — Lesswork Apps (Windows 10/11 Offline Desktop Tools)

## 1. Fastest Install Today (Microsoft Store Signed — Zero SmartScreen Warning)

All live Microsoft Store releases can already be installed via Windows Package Manager (`winget`) directly from `--source msstore`:

```powershell
# Audiobook Organizer — MP3/FLAC/M4A/WAV to chaptered M4B
winget install --id 9NF51V97PZM8 --source msstore

# StatementSheet Studio — Offline Bank Statement PDF to Excel, CSV, QBO & OFX
winget install --id 9NP22M9GL8FP --source msstore

# RedactPDF Studio — Permanent Burned-In PDF Redaction & Bates Stamping
winget install --id 9PJ59NVVPS5R --source msstore

# LocalPDF Studio — Offline PDF Merge, Split, Compress & AES-256 Encrypt
winget install --id 9N24GJ06W2HK --source msstore

# PrintPack Studio — 1 Artwork to All 6 Etsy 300 DPI Ratios & <20 MB ZIPs
winget install --id 9N75V2LBZBBQ --source msstore

# HEIC & RAW Batch Studio — Batch HEIC/RAW to JPG/PNG/PDF & EXIF/GPS Stripper
winget install --id 9PCX017V6ZHG --source msstore
```

---

## 2. Direct `winget-pkgs` Community Manifests (Schema v1.6.0)

| Package ID | Version | Installer Type | Verified SHA-256 |
| :--- | :---: | :---: | :--- |
| `LessworkApps.PrintPackStudio` | `0.9.0` | MSI (`x64`) | `7D50C737788268E57A8726B08B1272721F30981CA65DAB51C42BA8922A2FAB46` |
| `LessworkApps.AudiobookOrganizer` | `0.9.3` | Portable ZIP (`x64`) | `B514DAED51D7C523AD73EE76770262D02667634DF2476AA6F56A7C0497E9646A` |

### Validate & Test Locally

```powershell
winget validate --manifest winget-manifests\manifests\l\LessworkApps\PrintPackStudio\0.9.0
winget validate --manifest winget-manifests\manifests\l\LessworkApps\AudiobookOrganizer\0.9.3

# Local manifest install test
winget install --manifest winget-manifests\manifests\l\LessworkApps\PrintPackStudio\0.9.0
```

### Submit to `microsoft/winget-pkgs`

Fork `https://github.com/microsoft/winget-pkgs`, copy `winget-manifests/manifests/l/LessworkApps/` into `manifests/l/LessworkApps/`, or use `wingetcreate`:

```powershell
wingetcreate submit winget-manifests\manifests\l\LessworkApps\PrintPackStudio\0.9.0
wingetcreate submit winget-manifests\manifests\l\LessworkApps\AudiobookOrganizer\0.9.3
```
