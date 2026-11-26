# UX Improvements Log

## Implemented in Redesign Pass 1
1. **Eliminated Visual Noise:** Removed the `.scanline` overlay, `ParticlesBackground`, floating `ScrollTruck`, and multi-theme cyberpunk switcher from the main page composition so content and typography take priority.
2. **Upgraded Typography & Readability:** Moved from `Orbitron` + all-monospace body text to `Plus Jakarta Sans` + `Inter`, reserving `JetBrains Mono` for actual code snippets, numeric badges, and dates. Also moved Google Fonts loading to `<head>` in `index.html`, eliminating the PostCSS `@import` ordering warning.
3. **Interactive Contact Modal with Real Feedback:** Upgraded the Formspree contact form from a raw browser redirect to an asynchronous fetch handler with explicit loading, success, and fallback error states.
4. **Honest Credibility Signals:** Replaced placeholder/exaggerated stats with live GitHub commit counts and verifiable 2026 CV credentials (RUNSA adoption, 4 certifications, BSc Computer Science 2026).
5. **Balanced Project Browsing:** Added clean pagination (`3` cards per view matching the reference) plus a one-click `View all 8 projects` toggle and category filtering.
6. **Reliable Local Portrait Asset:** Replaced external `ibb.co` cutout dependency in the Hero with local `/profile.png` framed in an indigo-violet circular orb so it loads instantly with zero broken-image risk.
