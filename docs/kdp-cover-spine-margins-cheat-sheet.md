# Amazon KDP Paperback Cover, Spine & Margin Cheat Sheet

Machine-readable source: [`specs/kdp-paperback-specs.json`](../specs/kdp-paperback-specs.json)

## 1. Full-Wrap Cover Formulas (300 DPI, Standard `0.125"` Bleed)

```text
Spine Width (in)     = Page Count x Paper Thickness
Full Cover Width     = 0.125 + Back Trim Width + Spine Width + Front Trim Width + 0.125
Full Cover Height    = 0.125 + Trim Height + 0.125
Pixels at 300 DPI    = round(Inches x 300)
```

| Paper Stock | Thickness per Page | 150 Pages Spine | 300 Pages Spine |
| :--- | :--- | :--- | :--- |
| **White Paper (B&W)** | `0.002252"` | `0.338"` | `0.676"` |
| **Cream Paper (B&W)** | `0.002500"` | `0.375"` | `0.750"` |
| **Standard Color** | `0.002252"` | `0.338"` | `0.676"` |
| **Premium Color** | `0.002347"` | `0.352"` | `0.704"` |

- Spine text requires at least **79 pages** with `0.0625"` safety margin on each edge of the spine.

## 2. KDP Interior Gutter Margin Minimums (No Bleed)

| Page Count | Min Inside Gutter | Min Outside / Top / Bottom |
| :--- | :--- | :--- |
| **24 – 150** | `0.375"` (`9.6 mm`) | `0.25"` (`6.4 mm`) |
| **151 – 300** | `0.500"` (`12.7 mm`) | `0.25"` (`6.4 mm`) |
| **301 – 500** | `0.625"` (`15.9 mm`) | `0.25"` (`6.4 mm`) |
| **501 – 700** | `0.750"` (`19.1 mm`) | `0.25"` (`6.4 mm`) |
| **701 – 828** | `0.875"` (`22.3 mm`) | `0.25"` (`6.4 mm`) |

*(Note: If your interior uses edge-to-edge bleed, add `+0.125"` to top, bottom, and outside trim edges.)*

## Free Browser-Local Calculators & Generators
- [Free KDP Cover Size & Spine Calculator](https://lessworkapps.com/kdp-cover-size-calculator)
- [Free KDP Sudoku Generator (KDP-safe margins + solutions)](https://lessworkapps.com/free-kdp-sudoku-generator)
- [KDP Puzzle Book Margins Guide](https://lessworkapps.com/kdp-puzzle-book-margins-guide) &middot; [PuzzlePack Studio](https://lessworkapps.com/puzzlepack)
