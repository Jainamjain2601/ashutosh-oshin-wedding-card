# Jain invitation — work in progress

## Resume here

Check Git before continuing. The invitation preview runs at `http://127.0.0.1:3001`. Work section by section, starting from the temple. Music stays off.

The version chooser is in the top-left corner. Version 1 is the earlier card. `?version=2` opens the new temple composition. `?version=3` shows the elephant toran preview with Desktop and Phone toggles plus Small, Medium, and Large size controls (65%, 80%, and 95%). The user approved its pale ivory marble finish; Version 2 uses the Medium 80% size on all screens. The V2 heading sits below the toran on phones. Version 1 retains the original floral frame.

Version 2 reveals the actual hero behind the moving doors. The camera pushes gently from 0.935× to 1× as the doors open, and the frame fades away while the temple stays in place. The temple, stairs, courtyard, lotus lake, and bridge are one foreground per layout, sized at their original proportions. Desktop extends the outer lake edges separately at wide ratios. The side trees and the greener mountains drift at different rates. The clear sky above the temple leaves more space below the title. The gate handoff also works with reduced motion.

V2 illustration masters are `public/a/hero/temple-v2-desktop-master.png` and `temple-v2-mobile-master.png`, with corresponding WebP files. Built-in ImageGen was directed to create an original broad, carved ivory Jain temple with a small dhwaja, a single centered path, and transparent margins above the waterline. The mobile version uses shorter wings and a longer bridge so the full spire and temple fit on a phone. `mountains-v2-master.png` is the more verdant mountain treatment with low valley mist. Reviewed through the gate at 1440, 430, 390, and 360 pixels. See `docs/previews/temple-v2-desktop.jpg`, `docs/previews/temple-v2-mobile.jpg`, and `docs/previews/temple-v2-opening.jpg`.

The chosen direction for the Version 3 review is saved as `public/a/hero/floral-corners-v2-desktop-master.png` and `floral-corners-v2-mobile-master.png`, with corresponding WebP files. ImageGen edited the existing silhouettes and open centers to have pale carved lotus and jali panels, fine antique gold edging, and restrained white flowers with sage leaves. The earlier standalone options are retained as `toran-marble`, `toran-jasmine`, and `toran-woven` for reference.

The current review design uses `public/a/hero/corner-temple-marble-master.png` and its WebP copy. Built-in ImageGen took the open corner silhouette from the original frame and used the Version 2 temple as the material reference for the warm ivory, buff shadows, and carved lotus relief. The earlier lotus inlay, gold lattice, and painted burgundy options are archived in `docs/previews/toran-corner-options.jpg`.

The gate still uses the original valley and temple reveal. The scrolling hero has independent sky, sun, clouds, mountain, mist and grove layers. On phones the enlarged temple and path use the existing combined artwork. On wide screens the higher-resolution original façade sits on a new landscape terrace, with the same fixed scale as its stairs and bridge. The tighter mobile flower arch becomes corner artwork on wide screens. The small dhwaja sits directly above the spire. The birds drift in the hero sky, respond to mouse movement only in the sky area, and stay still with reduced motion. Check on physical phones before delivery.

### Artwork for the local hero pass

The built-in ImageGen tool produced the transparent PNG masters below. The WebP copies are used on the site. The supplied temple façade and floral artwork are reused.

| Master under `public/a/hero/` | Prompt direction |
| --- | --- |
| `mountains-master.png` | Isolate a warm Aravalli range with crisp rocky ridges, angular silhouettes, individual trees, and light mist below the peaks. Transparent sky. |
| `grove-master.png` | Create a transparent grove with warmer golden foliage. Taller natural trees on the sides and lower shrubs across the middle, behind the temple. |
| `walkway-wide-master.png` | Retain the existing widescreen bridge, lotus lake, shoreline, and warm marble. Remove the tower and steps and leave a clear landing for the original carved façade. Transparent sky. |
| `clouds-master.png` | Three separated cloud clusters in cream and apricot dawn light, with clear edges on transparent alpha. |

The dhwaja is a small rectangular red and ivory pennant, informed by [photographs of a Palitana temple](https://apurvasheth.wordpress.com/2016/09/11/palitana-town-of-temples/) and the [Jinmandir brochure](https://1342372186.rsc.cdn77.org/common/jinmandir_brochure_english_11_03_2022.pdf#page=11). Confirm the exact flag design with the family if they have a specific temple in mind.

The prayer and welcome now share a scalloped arch leading to the peacock bridge. Six event frames read left to right by date. The mandap leads to the name placeholders and gallery. Replace the four dark blanks through photos.main and photos.gallery in content/gandhi-card.js. The countdown ends in the lotus pond scene. Production build passed. Mobile review used Chrome emulation at 320 × 700 and 390 × 844. No physical phone test yet.

Last updated: 29 December 2026. Read this file, then `docs/CODEX_BRIEF.md` and `content/gandhi-card.js` before continuing.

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

Review the local hero and its saved phone and desktop previews. The next visual pass is the walkway into the blessing. Review gate timing and loading separately. Preserve the exact Devanagari source strings in `content/gandhi-card.js`.
