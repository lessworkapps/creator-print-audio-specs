# Audio DTMF Keypad Tone & Call Recording PII Redaction Cheat Sheet

Quick engineering reference for permanently scrubbing spoken credit card digits, SSNs, dictated emails, and telephone **DTMF (Dual-Tone Multi-Frequency)** keypad bursts in WAV/MP3 call recordings locally.

## ITU-T Q.23 DTMF Frequency Matrix
| Low \ High | 1209 Hz | 1336 Hz | 1477 Hz | 1633 Hz |
| :--- | :---: | :---: | :---: | :---: |
| **697 Hz** | `1` | `2` | `3` | `A` |
| **770 Hz** | `4` | `5` | `6` | `B` |
| **852 Hz** | `7` | `8` | `9` | `C` |
| **941 Hz** | `*` | `0` | `#` | `D` |

## Irreversible Redaction Standards
- Use the **Goertzel algorithm** over sliding windows (`~40 ms`) to target only those 8 frequencies cleanly.
- Overwrite raw PCM samples directly (**never** reversible mute envelopes).
- Recommended mask: **1000 Hz sine bleep at `-12 dBFS`**, digital silence, or comfort noise.
- Apply **~80 ms safety-collar padding** + **~6 ms edge fade** so consonants never leak and clicks are avoided.
- Never log redacted secret words/digits in compliance certificates — store only **SHA-256 hashes**, timestamps, mask mode, and interval counts.

## Zero-Upload Browser Bleeper
- **RedactAudio Web Bleeper:** https://lessworkapps.com/redactaudio-web
- **Full PCI / FOIA / HIPAA Guide:** https://lessworkapps.com/bleep-credit-card-numbers-dtmf-tones-call-recording-offline
