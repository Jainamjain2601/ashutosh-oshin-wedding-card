# Wedding Card — Build Doc (shared source of truth)

This is the handoff/coordination doc between **Claude Code** and **Codex**. Keep it current.

## What this project is
A scroll-driven wedding invitation. The live code is the **Ashutosh & Oshin / Ram Mandir** card, which is the **base/engine**. The real deliverable is a **Jain-themed** re-skin of this same engine (future work — not applied yet).

Flow: **Slide 0 (a door you tap)** → doors swing open inward + camera pushes in → crossfades into the **continuous-scroll invitation** (Hero → Blessing → Events → Couple → Venue → RSVP → Countdown).

## Stack
- Next.js 15 (App Router), React 19. Dev: `npm run dev` (port 3000).
- **Motion** (`motion`, imported as `motion/react`) — MIT-licensed, the same engine Framer uses. Installed.
- Fonts via `next/font/google` in `app/layout.jsx`: EB Garamond (`--f-body`), Pinyon Script (`--f-script`), Noto Serif Devanagari (`--f-deva`), Italiana (`--f-display`), **Great Vibes (`--f-vibes`)**, **Cinzel (`--f-cinzel`)**.

## File map
- `components/Invitation.jsx` — everything: `DoorGate` (Slide 0), all sections, and the page component.
- `app/globals.css` — all styles. Door-gate block is at the bottom: search `Slide 0 : door gate`.
- `app/layout.jsx` — fonts.
- `public/a/door-*.png` — door-gate assets: `door-arch`, `door-left`, `door-right`, `door-floor`, `door-bowl`, `door-garland`, `door-button`, `door-monogram`.
- `AO_Opening_Assets/` — original layered asset pack from the client + `README.txt` (layer spec + reveal notes + approved reference `11_approved_cover_reference.png`).

## Slide 0 — how the door works
State in the page component: `opening` → `closing` → `entered`.
- Tap → `opening=true`: doors swing (`rotateY` ±76°), overlay monogram + Tap-to-Open fade out, the reveal (temple) scales up (camera-in).
- Right door's `onAnimationComplete` → `doorsDone()` → `closing=true` (the whole `.dg` fades out over ~0.9s, crossfading to the real Hero behind it) → after 850ms `entered=true` (gate unmounts, scroll begins).

Layer stack inside `.dg-stage` (9:16, `aspect-ratio:941/1672`, `perspective` on `.dg`):
- `.dg-reveal` (z0, `overflow:hidden`) → inner `.dg-reveal-img` (temple = `pillar.webp`) that **scales** for the camera-in. Clipped so it never spills past the frame.
- `.dg-doors` (z1, `preserve-3d`) → `.dg-door.left/.right`, hinged at outer edges (`transform-origin:left/right center`), `backface-visibility:hidden`.
- `.dg-arch` (z3) static frame with transparent center; `.dg-floor` (z4); `.dg-bowl` / `.dg-garland` (z5) — all **static**, they mask the door edges.
- `.dg-overlay` (z6) monogram; `.dg-btn` (z7) Tap to Open. Both fade on tap.

### Tunable knobs (in `DoorGate`, `components/Invitation.jsx`)
- `swing` = door open duration/ease (currently 4s), door angle (±76°).
- `cam` = camera-in duration (4.8s) and scale (1.2).
- `.dg` fade `duration` (0.9s) + the 850ms `setTimeout` in `doorsDone` = the crossfade handoff.
- Positions/sizes: the `.dg-*` CSS classes (bowl/garland/monogram/button %).

## Done
- Door gate matches the approved reference (arch, doors, garlands, bowls, floor, A/O monogram, Tap to Open).
- Overlay text ("YOU ARE INVITED", "Ashutosh & Oshin", "#OG Found His AG") **removed** per client — only the monogram + button remain.
- Doors swing **inward**, slow; camera-in **clipped** so the frame stays static and nothing spills at the sides; music **off** (removed autoplay).

## Known issues / improvement targets (for Codex)
1. **Seamless handoff** — `.dg-reveal-img` (temple corridor) ≠ Hero's first frame (sky + spire + names). The crossfade hides most of it, but making them share/match would be truly seamless.
2. **Door-swing readability** — doors stop at 76° then crossfade; the inward swing could read more clearly with light spill through the widening gap, a soft inner-edge shadow, or a touch of door thickness.
3. **Desktop presentation** — the 9:16 stage letterboxes on wide screens (mobile-first). Decide the desktop treatment.
4. **Mobile calibration** — registration %s were tuned on a desktop window; verify door/frame fit on a real 9:16 device.
5. **Asset weight** — `public/a/door-*.png` are ~1–2 MB each; convert to `.webp`.
6. **Reduced motion** — README asks for instant-open on `prefers-reduced-motion`; currently only disables the CSS transition.

## Working rules (two agents, one repo)
- **Lanes:** Claude owns `app/`, `components/`, the animation/scroll engine. Codex: coordinate here first; don't both edit the same file in the same round.
- **git is NOT initialized** — strongly recommended before parallel work so changes are diffable/revertable.
- Images come from **ChatGPT** (neither agent generates them); prompts + specs live here.
- Jain re-skin is future work; the theme/iconography must be accurate and client-approved.
