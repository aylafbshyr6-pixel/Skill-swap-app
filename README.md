# Skill Swap System

A bilingual (English / Arabic with RTL support), non-monetary peer-to-peer skill exchange web prototype developed for **HCI 2011** (Umm Al-Qura University). Students can discover peers, request skill swaps, schedule sessions with conflict checks, and toggle high-contrast accessibility modes.

## Links & Artifacts

- **Live Web App (Netlify):** https://regal-kulfi-cad244.netlify.app
- **Figma Prototype:** https://www.figma.com/design/hebajQiAGT7vLTx9ANowFf/Skill-Swap?node-id=0-1&m=dev&t=jnVbEllkeOntjO2F-1
- **GitHub Repository:** [https://github.com/aylafbshyr6-pixel/Skill-swap-app]
- **Demo Video (2–3 min):** [https://youtu.be/Qs5NMZAP_F4
## Project Structure

- `index.html` — Application markup, bilingual/RTL container structure, and semantic landmarks.
- `style.css` — Design system tokens, RTL mirroring, responsive layout, and high-contrast (`HC`) themes.
- `app.js` — Interactive flow state, slot availability/conflict validation, adaptive UI triggers, profile & authentication views, and `localStorage` persistence.

## Key Features

- **Bilingual & RTL Layout:** Switch between English (`LTR`) and Arabic (`RTL`) with mirrored navigation and `Inter` / `Cairo` typography.
- **Accessibility & Contrast:** High-contrast mode (`HC`) targeting WCAG 2.2 AA contrast ratios, ARIA live regions, and keyboard-accessible controls.
- **Adaptive UI Mechanisms:** Dwell-time hesitation hints, progressive disclosure filters, and schedule conflict guards.
- **Refined Booking Flow:** Clear slot legend (Available, Selected, Booked) and a unified pending-state booking summary (`Awaiting confirmation`).

## Running Locally

1. Extract `skill-swap-app.zip` (or clone the repository).
2. Open `index.html` directly in a browser, or serve the folder with a local static server (e.g., `python -m http.server 8080`).

## Data & Telemetry Notes

- **Backend / Persistence:** Proposed Firestore collections (`users`, `swapRequests`, `sessions`, `telemetryEvents`) are documented in the Phase 4 report; client-side `localStorage` states are used for interactive demos.
- **Simulated Metrics:** Any dashboard figures in the prototype and report are illustrative mock data, not live production telemetry.
- **AI Disclosure:** Claude (Anthropic) was used on December 19, 2026 for heuristic/accessibility review and a first-time-student walkthrough, with findings verified manually.