# Jain invitation — work in progress

Last updated: 22 December 2026. Read this file, then `docs/CODEX_BRIEF.md` and `content/gandhi-card.js` before continuing.

## User direction

- Build the Gandhi family Jain wedding invitation. The Ram Mandir Framer site is a close inspiration for pacing and grandeur, not content to copy.
- Mobile layout is the first priority. Keep the gate as the opening experience and refine its camera move and handoff.
- The experience should feel like a polished, grand card with smooth, restrained animation.
- Do not use music yet; the user will decide on a song later.
- Keep assets and progress in the repository so a future session can continue.
- Use visible placeholders for the bride and groom until their names are supplied. Do not invent names or family relationships.

## Current implementation

- `app/page.jsx` renders `components/JainInvitation.jsx`. The previous `components/Invitation.jsx` and `app/globals.css` remain as the original reference build but are no longer active.
- `app/layout.jsx` loads `app/jain.css`, sets `lang="hi"`, and derives page metadata from `content/gandhi-card.js`.
- The gate uses the existing layered door artwork. Its family seal is live HTML, so the old A/O monogram is not shown.
- The gate reveal and hero use the same clean Jain temple art. The reveal scales from 1 to 1.12 around the temple center while the doors swing to 80 degrees over 3.55 seconds. The gate then fades into a hero that settles from scale 1.12 to 1. This keeps the camera direction consistent.
- The scroll sequence currently includes invocation, welcome couplet, couple placeholders, all six programme events, the venue with a map link, the verbatim baraat note, and a countdown using `card.weddingDate`.
- Large entrances use Motion with opacity and vertical movement. Reduced-motion users get an immediate gate open.
- No audio element, autoplay, or music control exists in the active page.

## Saved artwork and visual checks

- `public/a/jain-temple-clean.png`: full-size 941 × 1672 clean master, generated from the existing scene with the sample names and seated couple removed.
- `public/a/jain-temple-clean.jpg`: 545 KB runtime copy used on the page; the PNG master remains for future edits.
- `docs/previews/mobile-gate.jpg`, `mobile-opening.jpg`, `mobile-hero.jpg`: captures from a real 390 × 844 Chrome device emulation. The gate stage is 475 × 844 and is symmetrically cropped by 42.5 px on each side to fill the tall phone without stretching the artwork.
- A production `npm run build` completed successfully after allowing Google Fonts access. The gate, mid-opening frame, hero, welcome, couple, events, venue, and countdown were visually inspected at 390 × 844.
- The gate, hero, events, and venue were also inspected at 320 × 700. The portrait stage was inspected on a 1440 × 900 desktop viewport.
- Reduced-motion emulation confirmed that tapping opens the gate immediately, unlocks scrolling, and leaves no audio element on the page.

## Details still needed

- Groom and bride names. Current visible placeholders: “वर का नाम” and “वधू का नाम.”
- Whether Shri Mukeshji Gandhi is the bride's father, groom's father, or another relative. The baraat text is displayed verbatim and does not assume this relationship.
- RSVP contact and desired RSVP behavior. No RSVP control is included because `content/gandhi-card.js` provides no contact number or destination.
- Music choice, later. Do not add playback until the user decides.

## Next review

Review the saved phone previews with the user, then refine any framing or pacing they request. Preserve the exact Devanagari source strings in `content/gandhi-card.js`. A real device check is still useful before delivery.
