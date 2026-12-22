# Codex Brief — Gandhi Family Jain Wedding Card

Hand this whole file to Codex. It carries the context, the reference, the asset plan, and a paste-ready prompt. Read `docs/BUILD.md` first for how the engine works.

---

## 1. Context (what already exists)

- **Engine (reuse, don't rebuild):** Next.js 15 + React 19, animations via **Motion** (`motion/react`). The base card (Ashutosh & Oshin / Ram Mandil) is the working reference build.
- **Slide 0 door gate** is built and working: tap → doors swing inward + camera-in → crossfade into continuous-scroll invitation. Full mechanic + tunable knobs in `docs/BUILD.md`.
- **Real content is ready:** `content/gandhi-card.js` — the Gandhi family card text (Devanagari, verbatim). This is the source of truth for all copy.
- **Fonts loaded** (`app/layout.jsx`): `--f-deva` = **Noto Serif Devanagari** (use for all Hindi), plus `--f-body`, `--f-script`, `--f-display`, `--f-vibes`, `--f-cinzel`.
- **Sections** live in `components/Invitation.jsx`: Hero, Blessing, Events, Couple, Venue, Rsvp, Countdown (+ `DoorGate`).

## 2. The goal
Reshape the base card into the **Gandhi family Jain wedding card**, driven entirely by `content/gandhi-card.js`, continuous scroll, mobile-first (9:16).

## 3. Reference link — use it properly
- **Design reference:** https://rammandirsignature.framer.website/ — the original Framer card this project reverse-engineers. Match its *feel*: slow reveals, layered depth, elegant serif + script type, warm cream/marble/gold palette, section-by-section scroll storytelling. Study its pacing and spacing, don't copy 1:1.
- **Local base build** (what we already have) is the structural reference — keep its section order and the door-gate handoff.

## 4. Assets
**In the library now (`public/a/`):**
- `jain-temple-reveal.png` (941×1672) — lakeside Jain temple scene. **Same canvas size as the door gate** → it's meant to be the scene revealed behind the opening doors (replaces `pillar.webp`). ⚠️ Has "Ashutosh & Oshin / #OG Found His AG" baked into the art — needs a **clean, text-free re-render** (see generation list).
- `jain-temple-facade.png` (1254×1254) — transparent-bg watercolor temple cutout. Reusable: hero, blessing, behind headings.
- `door-*.png` — the door-gate layers (arch, left/right doors, floor, bowls, garland, button, monogram).

**Assets to GENERATE (via ChatGPT — Codex writes the prompts, user runs them):**
1. **Clean reveal** — the lakeside Jain temple scene, 941×1672, **no text, no couple**, so real names go on as live HTML.
2. **Jain monogram** — replace the A/O medallion with the Gandhi couple's initials (pending names), Jain-styled.
3. **Jain motifs/dividers** — e.g. a small Jain emblem / lotus / ashtamangala divider to separate scroll sections.
4. Optional: a **clean door-reveal variant** tuned to the Jain temple palette.
Keep every generated asset: portrait scenes 941×1672, cutouts on transparent background.

## 5. Build tasks (the loop — iterate top to bottom)
1. **Door reveal → Jain temple.** Swap the gate's reveal layer from `pillar.webp` to the Jain temple scene (use `jain-temple-reveal.png` as placeholder until the text-free render lands).
2. **Invocation section.** श्री गणेश वंदना: `card.invocation` + `card.shloka`, Devanagari (`--f-deva`), centered, reverent spacing.
3. **Welcome couplet.** `card.welcome` (4 lines) + `card.family` ("गांधी परिवार").
4. **Hero / couple.** The two names — **PENDING from client** (`card.groom` / `card.bride` are empty). Build the layout; leave the names as the one obvious blank.
5. **Programme / events.** `card.events` (6 items) as a scroll timeline: name / day / date / time. Devanagari.
6. **Main day + venue.** `card.dateLabel`, `card.celebration`, `card.venue` (+ map via `mapQuery`).
7. **Baraat block.** `card.baraat.text` (verbatim), styled as a formal note.
8. **Countdown.** Already wired to `weddingDate` (पाणिग्रहण, 10 Mar 2027 10:30). Confirm it reads the new value.
9. **Pass:** Jain visual language throughout (marble/ivory + gold, Jain motifs), consistent Devanagari type, Motion scroll reveals per section.

## 6. Rules
- **Sacred/Devanagari text is verbatim** — never paraphrase or auto-translate `card.*` strings.
- Continuous scroll; **Motion** for all animation (no ad-hoc CSS keyframes for the big moves).
- Mobile-first 9:16; verify on a real phone viewport.
- **Lanes:** don't edit the same file Claude is editing in the same round; coordinate via `docs/BUILD.md`. Commit in small, labeled steps.
- Open blocker: **couple names** (and whether Mukeshji Gandhi is the groom's or bride's father).

---

## 7. PASTE-READY PROMPT FOR CODEX

> You are building a Jain wedding invitation website — the Gandhi family card. The repo is a working Next.js 15 + React 19 project that already has a Motion-powered "door gate" intro and a full set of scroll sections (base build: "Ashutosh & Oshin"). Your job is to reshape it into the real card.
>
> **Read first:** `docs/BUILD.md` (engine + door-gate mechanic) and `docs/CODEX_BRIEF.md` (this brief). **All copy comes from `content/gandhi-card.js`** — treat its Devanagari strings as verbatim, never paraphrase or translate them.
>
> **Design reference:** https://rammandirsignature.framer.website/ — match its feel (slow layered reveals, cream/marble/gold, elegant serif+script, section-by-section scroll), not pixel-for-pixel.
>
> **Theme:** Jain. Use the assets in `public/a/` (`jain-temple-reveal.png`, `jain-temple-facade.png`, the `door-*` layers). Where an asset is missing or has baked-in text, write a precise ChatGPT image prompt and list it for the user to generate (portrait scenes 941×1672; cutouts on transparent bg).
>
> **Work the task list in §5** top to bottom, in a loop: pick the next item, implement it with Motion animation + Noto Serif Devanagari (`--f-deva`), keep continuous scroll and mobile-first 9:16, commit in small labeled steps, and leave the couple's names as the single blank (pending from the client). Don't edit a file Claude is mid-change on; coordinate via `docs/BUILD.md`.
