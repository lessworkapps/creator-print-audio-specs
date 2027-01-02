# Audiobook Length, Bitrate & M4B Packaging Cheat Sheet

Machine-readable source: [`specs/audiobook-m4b-specs.json`](../specs/audiobook-m4b-specs.json)

## 1. Manuscript Word Count to Audio Duration

- **ACX Industry Benchmark:** ~**9,300 words per finished hour** (`~155 wpm`).
- **Deliberate / Literary Fiction:** ~**8,500 words/hour**.
- **Brisk Non-Fiction:** ~**10,500 words/hour**.

| Manuscript Length | Est. Runtime (9,300 wph) | Runtime at `1.25x` | Runtime at `1.5x` |
| :--- | :--- | :--- | :--- |
| **30,000 words** | `3h 14m` | `2h 35m` | `2h 09m` |
| **90,000 words** | `9h 41m` | `7h 45m` | `6h 27m` |
| **150,000 words** | `16h 08m` | `12h 54m` | `10h 45m` |

## 2. AAC-LC M4B vs. MP3 Folder Size (Example: 10h 30m Book)

| Format & Bitrate | Est. Size | Recommended Use |
| :--- | :--- | :--- |
| **64 kbps AAC-LC M4B** | `295.3 MB` | Apple Books & clean spoken-word narration |
| **96 kbps AAC-LC M4B** | `443.0 MB` | Balanced multi-voice & subtle ambience |
| **128 kbps AAC-LC M4B** | `590.6 MB` | Dramatized casts, music & soundscapes |
| **192 kbps Source MP3 Folder** | `885.9 MB` | Unmerged legacy chapter files |

## 3. Player Metadata Mapping (`M4B` Containers)
- **Book Title** -> `title`
- **Author** -> `artist`
- **Narrator** -> `composer`
- **Series** -> `grouping`

## Free Tools & Guides
- [Free Audiobook Length, Speed & M4B Bitrate Calculator](https://lessworkapps.com/audiobook-length-bitrate-calculator)
- [How to Merge MP3 Files into One M4B with Chapters (Windows)](https://lessworkapps.com/merge-mp3-to-m4b)
- [Audiobook Web Studio — Free Browser M4B Maker (Mac, Windows & Linux)](https://lessworkapps.com/audiobook-web)
- [Audiobook Organizer (Windows 10/11)](https://lessworkapps.com/audiobook) · [Microsoft Store (`9NF51V97PZM8`)](https://apps.microsoft.com/detail/9NF51V97PZM8)
