# DMC Cross-Stitch Fabric Size, Floss Skein & Perler Bead Cheat Sheet

Quick reference for cross-stitch pattern makers and Perler bead designers converting pixel artwork into printable charts.

---

## 1. Finished Design Size & Framing Cut Formula

```text
finished_width_in  = pattern_width_stitches  / effective_stitches_per_inch
finished_height_in = pattern_height_stitches / effective_stitches_per_inch
fabric_cut_in      = finished_size_in + 6.0   (3.0" framing margin per side)
```

For Evenweave / Linen stitched **over 2**, divide the fabric count by `2` to get `effective_stitches_per_inch` (e.g., `28-ct` over 2 = `14` stitches/inch, matching `14-ct Aida`).

| Fabric | Effective Stitches / in | Recommended Strands | Approx. Stitches / 8m DMC Skein (2-strand) | Approx. Stitches / 8m DMC Skein (3-strand) |
| :--- | :---: | :---: | :---: | :---: |
| 11-ct Aida | 11 | 3 | ~1,500 | ~1,000 |
| 14-ct Aida | 14 | 2 | ~1,800 | ~1,200 |
| 16-ct Aida | 16 | 2 | ~2,000 | ~1,350 |
| 18-ct Aida | 18 | 2 | ~2,200 | ~1,450 |
| 22-ct Aida | 22 | 1 | ~2,500 | ~1,650 |
| 25-ct Evenweave (over 2) | 12.5 | 2 | ~1,650 | ~1,100 |
| 28-ct Evenweave (over 2) | 14 | 2 | ~1,800 | ~1,200 |
| 32-ct Linen (over 2) | 16 | 2 | ~2,000 | ~1,350 |

> Each standard **DMC 6-strand cotton skein** is **8.0 meters (8.7 yards)**. Always add a `15–20%` buffer for knots, starts/stops, and color travel across open gaps.

---

## 2. Eliminating Confetti Stitches Before Printing

Automated photo-to-cross-stitch conversions often introduce isolated single-pixel "confetti" stitches that add dozens of extra DMC skeins without improving visual readability:

1. **Quantize in perceptual CIELAB space**, not naive Euclidean RGB, so skin tones and neutrals stay smooth.
2. **Merge rare palette entries** contributing fewer than ~0.5% of total stitches into their nearest CIELAB neighbor.
3. **Run majority-neighbor cleanup** on isolated 1-stitch specks while preserving strong edge lines.

For a full walkthrough and worked examples, see the [confetti stitch cleanup guide](https://lessworkapps.com/remove-confetti-stitches-cross-stitch-pattern).

---

## 3. Standard Perler Bead Pegboard Dimensions

| Board Type | Bead Diameter | Peg Grid | Approx. Board Size |
| :--- | :---: | :---: | :---: |
| Standard Midi Perler | `5.0 mm` | `29 × 29` | `~5.7 in` |
| Mini Perler | `2.6 mm` | `28 × 28` | `~2.9 in` |

---

## Interactive Browser-Local Tools (Zero Artwork Uploads)

- **Quick floss & fabric sizing**: [DMC Cross-Stitch Floss & Skein Calculator](https://lessworkapps.com/dmc-cross-stitch-floss-skein-calculator)
- **Reduce wasted skeins**: [How to Remove Confetti Stitches from Cross-Stitch Patterns](https://lessworkapps.com/remove-confetti-stitches-cross-stitch-pattern)
- **Generate printable DMC / Perler PDF charts locally**: [StitchGrid Studio](https://lessworkapps.com/stitchgrid)
