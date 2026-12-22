# Devpost Submission Draft — Quiet Corners

> Ready to copy and paste into Cosmo Hacks 2026 on Devpost (College/University Division).

## Project Name
**Quiet Corners**

## Tagline (One-Sentence Pitch)
A calm, zero-backend web app for students to record, filter, and share peaceful campus spots—matched to the current time of day.

## Inspiration / The Problem
As a sophomore majoring in Electronic Information Engineering Technology, I enjoy quiet study sessions, taking short mental breaks, and shooting campus landscapes. Yet on almost every campus, knowing which library floor is actually silent, which corridor bench has power outlets, or which lakeside bench gets the best golden-hour light depends entirely on word of mouth. Incoming freshmen and quieter students often spend weeks wandering crowded buildings before discovering places where they feel comfortable.

I wanted to build a lightweight, distraction-free tool that lets students document the peaceful corners they find and quickly answer one practical question: *"Where is a good quiet spot to go right now?"*

## What It Does
**Quiet Corners** runs 100% in the browser with no login, no server, and no clutter:
- **Curated Campus Wall**: Launches with 12 realistic, generic campus spots (library north reading wing, teaching building glass corridor, lakeside stone steps, 2F cafeteria window corner, dorm courtyard garden, lab stairwell landing, etc.), each detailing quietness level (1–5), suitable activities (*Study, Zone out, Photography, Quiet chat*), best time slots, power outlet availability, and lighting quality.
- **Smart Filtering & "Recommend Now"**: Filter spots by activity, quietness level, time of day, and outlets—or click **Recommend Now** to match your device's local clock and immediately surface the top 3 spots suited to the current hour with clear match reasons.
- **Personal Spot Log (`localStorage`)**: Add newly discovered campus corners through a clean form. User-added cards persist across page refreshes in `localStorage` and can be deleted anytime.
- **One-Click Share Card & Text Copy**: Generates a minimalist, high-resolution share card locally using HTML5 `<canvas>` for instant PNG download, alongside a formatted text summary ready to paste into group chats.
- **Bilingual & Restrained UI**: Instant Chinese / English toggle, Light & Dark modes, mobile-responsive layout, and a warm off-white / sage palette with generous whitespace.

## How I Built It (Technologies & Tools)
- **Frontend**: Pure HTML5, CSS3 (custom properties for Light/Dark themes and CSS Grid), and Vanilla JavaScript organized into five clean modules (`i18n.js`, `data.js`, `recommender.js`, `share.js`, `app.js`).
- **Storage**: Browser `localStorage` for user-created corners, language preference, and theme state.
- **Graphics**: Native HTML5 Canvas 2D API for client-side share card rendering and PNG export without external dependencies or CORS issues.
- **Hosting-Ready**: Pure static site with relative paths that works both on GitHub Pages and when opening `index.html` directly from a local folder.

## Team
- **Solo Participant** — College/University Division (Sophomore, Electronic Information Engineering Technology).

## Challenges I Ran Into
- **Offline & `file://` Compatibility**: Modern ES modules and external web fonts/images often break or taint `<canvas>` exports when a static site is opened directly from local disk. I solved this by structuring classic IIFE script modules and drawing the entire share card locally with system typography and vector shapes.
- **Time-Aware Recommendations**: Designing a simple, transparent scoring function that balances current time-slot fit, quietness, and contextual perks (like power outlets during morning/night study hours vs. golden-hour light for evening photography) without overcomplicating the UI.
- **Bilingual Text Wrapping on Canvas**: Chinese characters wrap character-by-character while English wraps on spaces. I wrote a custom mixed-script Canvas line-wrapping helper so both languages look balanced on exported PNG cards.

## What I Learned
- Building a restrained, calm interface requires deliberate restraint—clear visual hierarchy, whitespace, and thoughtful micro-copy matter more than flashy animations.
- Pure vanilla web standards (`localStorage`, CSS custom properties, Canvas 2D, and semantic HTML) are surprisingly powerful for shipping a fast, zero-maintenance student utility.

## What's Next
- Import/export JSON backup so classmates can exchange entire campus spot collections.
- Optional seasonal/weather tags (e.g., *great on rainy days*, *shaded in summer*).

## AI Tool Disclosure
In accordance with Cosmo Hacks 2026 guidelines, I used Gemini as a coding and writing assistant during the official build period (Dec 19, 2026 – Jan 18, 2027) to help structure the modular JavaScript files, draft CSS theme tokens and Canvas drawing routines, and polish English copy for the README and submission. I defined the original idea, student pain points, feature scope, aesthetic direction, and verified the implementation myself.
