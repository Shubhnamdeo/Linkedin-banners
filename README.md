<div align="center">

# 🎨 LinkedIn Banners Studio

**Design crisp, high-impact `1584 × 396` LinkedIn profile banners right in your browser — zero signup, zero watermark, zero dependencies.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://shubhnamdeo.github.io/Linkedin-banners/)
[![Export](https://img.shields.io/badge/Export-PNG%20|%20JPG%20|%20WebP%20|%20PDF-10b981?style=for-the-badge)](#export-formats)
[![Layouts](https://img.shields.io/badge/Layouts-11%20Styles-7c3aed?style=for-the-badge)](#11-layouts)
[![Palettes](https://img.shields.io/badge/Palettes-12%20Themes-f59e0b?style=for-the-badge)](#12-color-palettes)
[![License](https://img.shields.io/badge/License-MIT-0f172a?style=for-the-badge)](#license)

</div>

---

## ✨ Why LinkedIn Banners Studio?

Most banner makers lock HD exports behind paywalls, add watermarks, or make you manually guess where LinkedIn's circular profile photo will cover your text.

**LinkedIn Banners Studio** runs 100% client-side using HTML5 Canvas — giving developers, engineers, and designers an instant, pixel-accurate cover studio with live safe-zone preview and one-click export in **PNG, JPG, WebP, or PDF**.

---

## 🚀 Key Features

- **11 Developer & Designer Layouts** — From minimalist Swiss typography to terminal windows, bento grids, editorial serif, glassmorphism, and IDE configs.
- **12 Curated Color Palettes** — Light, dark, cloud, emerald, cyber, crimson, amber, mint, lavender, and ocean themes.
- **4 Role Presets** — Instant starting templates for *Software Engineer*, *Salesforce Dev*, *GenAI Engineer*, and *UI/UX Designer*.
- **Click-to-Edit Canvas** — Click directly on any text element on the banner to jump straight to, focus, and highlight its input field.
- **Content Size & Alignment Controls** — Zoom content from **50% to 140%** and toggle **Align: Center** vs. LinkedIn safe-zone offset.
- **Interactive Avatar Safe-Zone Guide** — Toggle the overlay *and* upload your own profile photo to preview the exact crop before exporting.
- **Multi-Format Export** — Download exact `1584 × 396` px files as **PNG**, **JPG**, **WebP**, or **PDF** (via jsPDF).
- **Live Generation Counter** — Tracks total banners exported (with offline `localStorage` fallback).
- **Zero Backend & Privacy-First** — Your text and avatar photo never leave your browser.

---

## 🗂 11 Layouts

| # | Layout | Best For |
|---|--------|----------|
| 1 | **Manifesto** | Clean engineering statement inside a framed card |
| 2 | **Terminal CLI** | Developers who love command-line aesthetics |
| 3 | **Bento Grid** | Highlighting metrics, badges, and stack in modular tiles |
| 4 | **Swiss Minimal** | Bold grid-aligned typography and crisp hierarchy |
| 5 | **Editorial Serif** | Writers, leaders, and creative professionals |
| 6 | **Aurora Glass** | Soft modern gradients with layered frosted depth |
| 7 | **Geometric Bauhaus** | Designers and builders wanting bold visual geometry |
| 8 | **Split Hero** | Two-column editorial hero + structured profile card |
| 9 | **Blueprint** | Technical CAD-inspired spec sheet with registration marks |
| 10 | **Glass Stack** | Overlapping translucent cards with accent bar |
| 11 | **Code Editor** | IDE `profile.config.ts` window with syntax styling |

---

## 🎨 12 Color Palettes

| Dark Themes | Light Themes |
|-------------|--------------|
| Editorial Carbon | Warm Paper |
| Salesforce Cloud | Nordic Sky |
| Midnight Emerald | Mint Studio |
| Espresso Bronze | Soft Lavender |
| Cyber Violet | |
| Crimson Slate | |
| Solar Amber | |
| Deep Ocean | |

---

## 📦 Export Formats

| Format | Notes |
|--------|-------|
| **PNG** | Lossless crisp text — recommended for LinkedIn uploads |
| **JPG** | Smaller file size for quick sharing |
| **WebP** | Modern compressed format for web portfolios |
| **PDF** | Landscape `1584 × 396` px document (via jsPDF) |

---

## ⚡ Quick Start

No build step, no `npm install` required.

### Option 1 — Open directly
1. Clone the repository:
   ```bash
   git clone https://github.com/Shubhnamdeo/Linkedin-banners.git
   cd Linkedin-banners
   ```
2. Open `index.html` in any modern browser.

### Option 2 — Serve locally
```bash
python -m http.server 8002
```
Then visit [http://127.0.0.1:8002](http://127.0.0.1:8002).

---

## 🧭 LinkedIn Banner Size Tips

- **Recommended dimensions:** `1584 × 396` px (4:1 aspect ratio)
- **Avatar overlap:** On desktop, LinkedIn's circular profile photo sits over the bottom-left corner. Use the **Safe-Zone Guide** and **Upload Avatar** buttons to verify nothing important is covered.
- **Fit tip:** If text feels slightly tight on mobile/desktop crops, slide **Content Size** down to **85%–95%**.

---

## 🛠 Tech Stack

- **HTML5 Canvas** — Pixel-accurate `1584 × 396` rendering & export
- **Vanilla JavaScript (ES6+)** — Zero framework overhead
- **Modern CSS3** — Responsive studio UI
- **Google Fonts** — *Inter* & *JetBrains Mono*
- **jsPDF** — Client-side PDF export

---

## 📁 Project Structure

```text
linkedin-banners/
├── index.html   # Studio UI, controls, and canvas container
├── style.css    # Theme, layout, and responsive styles
├── app.js       # Canvas engine, 11 layouts, 12 palettes, click-to-edit & exports
└── README.md    # Documentation
```

---

## 🗺 Roadmap

- [ ] Custom brand accent color picker (`<input type="color">`)
- [ ] Font switcher (*Inter*, *Space Grotesk*, *Playfair Display*, *JetBrains Mono*)
- [ ] Background pattern toggle (Grid, Dots, Diagonal, Clean)
- [ ] Live LinkedIn profile card mockup preview
- [ ] Shareable banner config via URL hash
- [ ] One-click Copy PNG to clipboard

---

## 🤝 Contributing

Contributions, new layouts, and color palettes are welcome!
1. Fork the repo
2. Create a feature branch (`git checkout -b feat/new-layout`)
3. Commit your changes (`git commit -m "feat: add new layout"`)
4. Open a Pull Request

---

## 📄 License

This project is open source under the **MIT License**.

<div align="center">

If this helped you level up your LinkedIn profile, give it a ⭐ on GitHub!

</div>
