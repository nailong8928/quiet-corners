# Quiet Corners (校园安静角落)

A calm, zero-backend web app for students to record, browse, and share peaceful campus spots for studying, unwinding, or landscape photography—matched to the current time of day.

Built for **Cosmo Hacks 2026** (College/University Division · Theme: *Tech for Student & Community Life*).

---

## Why Quiet Corners?

Finding a genuinely quiet corner on campus—which library floor stays silent, which corridor bench has power outlets, or which lakeside bench catches the best golden-hour light—usually relies on word of mouth. New students rarely know where to go. **Quiet Corners** turns those informal discoveries into a clean, shareable local directory that answers one simple question: *"Where is a good quiet spot to go right now?"*

## Features

- **12 Curated Campus Presets**: Generic campus spaces (library top floor, teaching building glass corridor, lakeside stone steps, 2F cafeteria corner, dorm courtyard garden, lab stairwell landing, etc.) with quietness score (1–5), suitable activities, best time slots, power outlet status, lighting notes, and practical tips.
- **Multi-Dimensional Filtering**: Filter by activity (*Study / Zone out / Photography / Quiet chat*), minimum quietness level, time of day (*Morning / Afternoon / Evening / Night*), and power outlet availability.
- **"Recommend Now" Engine**: Reads your device's local clock and automatically surfaces the top 3 quiet corners best suited to the current time window, with concise match reasons.
- **Add & Manage Personal Corners**: Add your own discovered spots via an inline modal form; entries persist automatically in browser `localStorage` across refreshes, and user-added spots can be deleted anytime.
- **One-Click Share Card & Text Summary**: Generates a high-resolution editorial share card locally on an HTML5 `<canvas>` for instant PNG download (no cross-origin issues, works offline), plus one-click formatted text copy to send to classmates.
- **Bilingual & Restrained Design**: Instant Chinese / English switching, Light & Dark modes, mobile-first responsive layout, warm off-white / soft sage palette, and zero flashy animations.

## Tech Stack

- **HTML5**: Semantic structure, accessible dialogs, and `<canvas>` 2D rendering.
- **CSS3**: Custom properties (CSS variables) for Light/Dark theming, responsive CSS Grid, and restrained micro-transitions.
- **Vanilla JavaScript (ES5/ES6 compatible)**: Modular IIFE scripts (`i18n.js`, `data.js`, `recommender.js`, `share.js`, `app.js`), zero build tools, zero external CDNs, and `localStorage` persistence.

## Project Structure

```text
quiet-corners/
├── index.html                  # Root entry point (ready for GitHub Pages or local double-click)
├── README.md                   # Project overview, local run guide & AI disclosure
├── assets/
│   └── favicon.svg             # Minimalist leaf icon
├── css/
│   └── style.css               # Light/Dark design system & responsive layout
├── js/
│   ├── i18n.js                 # Bilingual (ZH/EN) dictionary & language persistence
│   ├── data.js                 # 12 preset campus corners & localStorage CRUD helpers
│   ├── recommender.js          # Time-aware "Recommend Now" top-3 scoring logic
│   ├── share.js                # Local Canvas PNG card renderer & clipboard text exporter
│   └── app.js                  # State management, filtering, modals & DOM rendering
└── docs/
    ├── devpost-submission.md   # Devpost submission copy (English)
    └── demo-video-script.md    # 2–3 minute demo video script & storyboard
```

## Running Locally

No installation, build step, or backend server is required:

1. Download or clone this repository.
2. Double-click `index.html` to open it directly in any modern browser (Chrome, Edge, Safari, Firefox).
   - *Optional*: You can also serve the folder locally with `python3 -m http.server 8000` and visit `http://localhost:8000`.
3. Because all paths are relative and `index.html` sits at the repository root, the project can also be published directly via **GitHub Pages** (`Settings → Pages → Deploy from branch`).

## AI Tool Disclosure (Cosmo Hacks 2026 Compliance)

In accordance with Cosmo Hacks 2026 rules, AI assistance (Gemini) was used transparently during the build window (December 19, 2026 – January 18, 2027) for:
- Structuring the client-side file architecture and vanilla JS module boundaries (`i18n.js`, `data.js`, `recommender.js`, `share.js`, `app.js`).
- Drafting the calm off-white/sage CSS design tokens, dark mode variables, and Canvas 2D share card layout code.
- Refining bilingual (Chinese/English) UI labels, README documentation, and English Devpost / demo script phrasing.

All product motivation, campus scenario design, feature requirements, aesthetic direction, testing, and final review were defined and owned by the author.
