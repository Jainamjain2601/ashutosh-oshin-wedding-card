# Jain invitation — work in progress

## Resume here

Use the working tree including staged changes. The second commit was interrupted. Check git status before continuing. Work section by section, starting from the temple. Music stays off.

TempleScene in components/JainInvitation.jsx renders the same two layers behind the gate and in the scrolling hero. The new valley-master.webp (source valley-master.png) contains no building. The transparent jain-temple-facade.webp sits on the bridge landing at 50% x and 56% y. The parent scales from 1.12 to 1.20 and rises 4% on scroll. The temple grows independently by another 13% around its base. The couple is a separate still cutout moving in perspective. The bells and clouds move independently after the doors open. Check this on physical phones before delivery.

The prayer and welcome now share a scalloped arch leading to the peacock bridge. Six event frames read left to right by date. The mandap leads to the name placeholders and gallery. Replace the four dark blanks through photos.main and photos.gallery in content/gandhi-card.js. The countdown ends in the lotus pond scene. Production build passed. Mobile review used Chrome emulation at 320 × 700 and 390 × 844. No physical phone test yet.

Last updated: 22 December 2026. Read this file, then `docs/CODEX_BRIEF.md` and `content/gandhi-card.js` before continuing.

## User direction

- Build the Gandhi family Jain wedding invitation. The Ram Mandir Framer site is a close inspiration for pacing and grandeur, not content to copy.
- Mobile layout is the first priority. Keep the gate as the opening experience and refine its camera move and handoff.
- The experience should feel like a polished, grand card with smooth, restrained animation.
- Do not use music yet; the user will decide on a song later.
- Keep assets and progress in the repository so a future session can continue.
- Use visible placeholders for the bride and groom until their names are supplied. Do not invent names or family relationships.
- The user reviewed the first pass and said it felt too basic. They want the first scrolling scene to feel alive: a distinct temple scene, independent animation layers, and a back-view bride and groom walking toward the temple.
- Reverse engineer the reference's actual mobile interaction and pacing. The live reference begins with a photo cover, then a temple scene with a back-view couple, and scrolls into blessing, events, couple photos, venue, and countdown. Keep this Jain-themed and use the supplied card text.
- The gate should display the supplied logo. The only logo currently found is the A/O monogram; confirmation about using it for the Gandhi card is pending.
- Focus on the gate and temple scene first. Polish later sections one at a time.

## Current implementation

- `app/page.jsx` renders `components/JainInvitation.jsx`. The previous `components/Invitation.jsx` and `app/globals.css` remain as the original reference build but are no longer active.
- `app/layout.jsx` loads `app/jain.css`, sets `lang="hi"`, and derives page metadata from `content/gandhi-card.js`.
- The gate uses the existing layered door artwork and currently shows `public/a/door-monogram.webp` in its center seal. This is the supplied A/O artwork; replace it if the user supplies a Gandhi logo.
- The gate reveal and hero use the same Jain temple walkway art. The reveal scales from 1 to 1.12 while the doors swing to 80 degrees over 3.55 seconds; the gate fades into a matching hero at scale 1.12.
- The hero is a 150svh sticky scene. During the first 50svh of scroll, clouds drift, the floral arch lifts, the title fades, and the couple moves up 40% of its own height while scaling to 0.72.
- The scroll sequence currently includes invocation, welcome couplet, all six programme events, couple name placeholders, a draft empty photo gallery, the venue with a map link, the verbatim baraat note, and a countdown using `card.weddingDate`. The user asked to focus on the temple first; the later sections are functional drafts, not yet visually approved.
- Large entrances use Motion with opacity and vertical movement. Reduced-motion users get an immediate gate open.
- No audio element, autoplay, or music control exists in the active page.

## Saved artwork and visual checks

- `public/a/jain-temple-clean.png`: full-size 941 × 1672 clean master, generated from the existing scene with the sample names and seated couple removed.
- `public/a/jain-temple-clean.jpg`: earlier 545 KB runtime copy, retained for comparison.
- The jain-temple-walkway files are earlier single-image versions retained for comparison.
- `public/a/couple-back-master.png` and `couple-back.webp`: anonymous back-view bride and groom cutout with transparent background. The WebP is active.
- Transparent WebP copies of the seven active door layers and the supplied monogram are active. Original PNG masters remain. Door layer transfer size fell from roughly 5.4 MB to under 0.7 MB.
- `docs/previews/mobile-gate.jpg`, `mobile-opening.jpg`, `mobile-hero.jpg`, `mobile-temple-scroll-a.jpg`, `mobile-temple-scroll-b.jpg`: 390 × 844 mobile captures. The gate stage is 475 × 844 and is symmetrically cropped by 42.5 px on each side to fill the tall phone without stretching the artwork.
- A production `npm run build` completed successfully after allowing Google Fonts access. The gate, mid-opening frame, hero, welcome, couple, events, venue, and countdown were visually inspected at 390 × 844.
- The gate, hero, events, and venue were also inspected at 320 × 700. The portrait stage was inspected on a 1440 × 900 desktop viewport.
- Reduced-motion emulation confirmed that tapping opens the gate immediately, unlocks scrolling, and leaves no audio element on the page.

## Details still needed

- Groom and bride names. Current visible placeholders: “वर का नाम” and “वधू का नाम.”
- Whether Shri Mukeshji Gandhi is the bride's father, groom's father, or another relative. The baraat text is displayed verbatim and does not assume this relationship.
- RSVP contact and desired RSVP behavior. No RSVP control is included because `content/gandhi-card.js` provides no contact number or destination.
- Music choice, later. Do not add playback until the user decides.
- Which A/O logo variant should be shown on the gate for this Gandhi card, or whether a separate Gandhi logo will be supplied. The current logo is a temporary use of the supplied A/O file.

## Next review

Review the updated phone previews with the user and refine the gate/temple camera, couple scale, and title timing first. The user explicitly asked to work one section at a time. The subsequent sections and empty photo slots can be refined afterward. Preserve the exact Devanagari source strings in `content/gandhi-card.js`. A real device check is still useful before delivery.
