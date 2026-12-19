# Plan 1 — Aman Singh profile card

Page kind: a one-screen personal profile for a full-stack developer. Implement in the existing Vite + React + TypeScript app. This document is the build specification, not the implementation.

## Goal and source of truth

Create a polished, responsive card that shows **Aman Singh**, **Full-Stack Developer**, and exactly three skills: **Go, React, PostgreSQL**. Keep the working light/dark toggle. Add an interactive two-sided card with a deliberate drag-to-flip motion, soft glare, and a responsive dot field inspired by the supplied clip. The extra functional feature is **Copy email** on the back of the card, with success feedback. All key content and controls must remain usable without pointer motion.

Use [the sitemap](https://singhaman.me/sitemap.xml) as the route index, then [home](https://singhaman.me/) and [resume](https://singhaman.me/resume) for profile facts. Confirmed facts: Aman Singh; Mumbai, India; full-stack developer; Go, React, and PostgreSQL among his skills; `work.singhaman@gmail.com` as the public contact. Keep the profile description short and original: “I build practical web products, from clear interfaces to reliable backend systems.” Link the portfolio to `https://singhaman.me/` and the resume to `https://singhaman.me/resume`. Do not invent employment status, availability, or metrics.

## Reference study

The supplied MP4 is **416 × 220, 60 fps, 6.50 s, without audio**. It depicts only the background effect, not the profile card. At 0–0.5 s the canvas is warm off-white with a faint, regular dot grid. Around 1–3.5 s, a soft cluster of dots darkens and appears to displace near the moving pointer, while distant dots remain fixed. Around 4–5.5 s the emphasis moves across the frame and fades. At 6 s the grid is near its quiet state again. Reproduce this restrained interaction; the card design below is a new composition because the clip gives no card layout to copy.

## Visual specification

### Composition

- Desktop reference viewport: **1440 × 900**. A slim header sits inside a centered **1120 px** shell, with `AMAN SINGH / PROFILE` at left and the theme toggle at right. The card is centered below, within a **min(920px, 100%)** stage. The page should fit naturally within the first screen at 900 px height; allow normal vertical scrolling on shorter screens.
- Header top inset **32 px**; card stage starts about **110 px** below the header. Add a small eyebrow above the card, “FULL-STACK DEVELOPER”, and a large plain headline, “Building useful software.” Keep the headline outside the card and no more than two lines on desktop.
- The card is a landscape object about **880 × 470 px** on desktop, with **28 px** corners and a thin translucent border. Front face: left **42%** is a sage/forest visual panel with the existing `AS` monogram, a quiet circular outline, and a small `BACKEND / WEB / INFRASTRUCTURE` label. Right **58%** is a warm paper surface holding name, role, short bio, three skill badges, and a small “Drag to turn” affordance. Avoid a stock portrait or fake logo.
- Back face: same dimensions, darker forest surface with a small `LET'S CONNECT` eyebrow, large name, one-line invitation, the email, **Copy email** button, portfolio and resume links, and an explicit **Show profile** button. Keep back-face text upright after rotation.
- The dot field fills the viewport behind all content. No large glow blobs, gradient wash, particle trails, or perpetual animation. Preserve generous empty space around the card so the dot movement reads clearly.

### Color, type, depth

| Token | Light | Dark |
| --- | --- | --- |
| Page | `#f3f0ec` | `#111715` |
| Card paper | `#fffdf9` | `#1b2521` |
| Main text | `#172820` | `#edf5ee` |
| Muted text | `#63736a` | `#a9b9ad` |
| Forest accent | `#214637` | `#93bd9e` |
| Sage visual panel | `#d5e5d5` | `#284437` |
| Quiet dots | `#ddd8d1` | `#344139` |

Use the existing Inter Variable font. Headline **clamp(40px, 5.5vw, 72px)**, weight 600, tight tracking; name **clamp(38px, 4.2vw, 58px)**; body **15–17 px**, line height **1.55–1.7**. Use uppercase tracking sparingly for eyebrows only. Card shadow: broad, low-opacity ambient shadow plus a tighter contact shadow; strengthen gently on hover/drag. Glare is a translucent radial highlight clipped to the card, not an opaque white disc. It follows local pointer coordinates, strongest near an edge and never washing out text. Target visible contrast of at least 4.5:1 for normal text and clear focus rings in both themes.

### Breakpoints

- **1024 px:** shell side padding 32 px; card width 100% within shell; reduce headline and stage gaps. Keep two card columns while each remains readable.
- **768 px:** card may remain landscape if its text still fits; use approximately 38/62 split and 32 px right padding. Header and headline stay aligned to the same outer edges.
- **640 px and below:** card becomes one column, visual panel roughly **190–220 px** tall, details below with **24 px** padding, **22 px** radius, no horizontal overflow. Do not force the card into one screen. Back face gets enough natural height for email and buttons. At **390 × 844** and **320 px** width, all controls have at least **44 × 44 px** hit areas and at least 8 px separation.

## Interaction specification

### Theme

Retain the existing behavior in `src/App.tsx`: system preference on first visit, explicit preference in `localStorage` afterward, `.dark` on `<html>`, and matching `color-scheme`. Keep the visible “Light mode” / “Dark mode” control and accessible label. Both front and back and the dot grid update immediately with the theme. A reload preserves the selected theme.

### Card tilt, flip, and glare

1. Pointer hover without pressing: card tilts at most **5°** on X/Y according to pointer position; glare tracks the same local coordinates. On leave, both return smoothly to neutral in roughly **350 ms**.
2. Pointer down on non-interactive card space: capture the pointer and enter drag mode. Horizontal displacement rotates the card around Y, following the hand at roughly **1° per 2 px**; a full 180° turn must be possible on a typical desktop drag. Keep vertical tilt mild (at most 4°). Add no scroll interception until the gesture is clearly horizontal, so mobile page scrolling remains usable.
3. Pointer release: if drag passes a sensible threshold (about **70 px** or **75°**) complete to the opposite face; otherwise spring/smoothly settle to the starting face. Snap to exact **0° or 180°** for readability, over roughly **450–600 ms**. Cancel/lost capture also settles cleanly. Repeated dragging works in both directions.
4. A visible **Flip card** / **Show profile** button performs the same face change for touch and keyboard users. Enter/Space activates it. Do not trigger a flip when clicking links, theme, or Copy email.
5. Front and back are separately layered with `backface-visibility: hidden` and `transform-style: preserve-3d`; keep back contents upright. Only the visible face is reachable by keyboard or screen reader. Update the control label/state when the face changes.
6. Respect `prefers-reduced-motion: reduce`: remove spatial tilt, drag animation, glare motion, and dot displacement; keep an instant button flip and all content accessible. A coarse pointer gets no hover-only behavior. Disable animated pointer effects when the document is hidden.

### Background dots

Use one viewport-sized `<canvas aria-hidden="true">` behind the page. No extra library or WebGL. Draw a regular **24 px** grid of small dots, about **1.3 px radius**, matching the clip's fixed spacing. Resize with device pixel ratio capped at 2 and redraw on resize/theme change. On pointer movement, schedule at most one `requestAnimationFrame`; dots within approximately **100 px** of the pointer darken smoothly and shift outward by at most **2–3 px**, based on distance. Beyond that radius, dots remain in their fixed grid positions. Ease the influence back over about **300–450 ms** when the pointer leaves. Maintain a quiet static grid on touch/reduced-motion devices. Keep the canvas `pointer-events: none` and never put it above controls.

### Extra feature: Copy email

Back-face button copies `work.singhaman@gmail.com` through the Clipboard API. On success, show “Copied email” in the button and a polite live announcement, then restore the original label after about 2 seconds. On failure, show “Could not copy” with a selectable mailto link still available. Never claim success before the clipboard promise resolves. The email is also a real `mailto:` link.

## Code scope and order

1. **`src/App.tsx`** — keep the current content and theme state where useful; replace the single-face card markup with a front/back card; add only the state/refs needed for face, pointer gesture, glare and copy feedback. Keep name/role/skills as real DOM text. Use existing `Button`, `Card`, and `Badge` components where they fit; avoid fighting the house Card's overflow/layout behavior for the rotating outer shell. Keep all actions as real buttons/links.
2. **`src/App.css`** — define page composition, two-face 3D card, drag/hover states, glare, responsive layouts, reduced-motion rules, and focus treatment. Use CSS variables for theme colors and per-frame transform/glare coordinates. Avoid a stack of animation libraries.
3. **`src/index.css`** — adjust only shared theme tokens required by the new palette. Preserve current shadcn/global conventions.
4. **`index.html`** — update the description if the final copy changes and set a theme-aware browser color if appropriate. Keep page title accurate.
5. **`README.md`** — document the added flip gesture, keyboard button, copy feature, and motion fallback after implementation.
6. **Small self-check for the new gesture/copy logic** — one focused test or assert-based check for threshold settling, both flip directions, and copy success/failure. Also manually verify theme persistence, links, touch scrolling, keyboard access, reduced motion, and no overflow.

No new dependency is needed. Keep the three skills and email in one obvious place in `App.tsx`; avoid a data model or configuration system for a single card.

## Acceptance and visual review

Run `bun run lint` and `bun run build`. Inspect at **1440 × 900**, **1024 × 768**, **768 × 1024**, **390 × 844**, and **320 × 700** in both themes. Compare the quiet and active dot states to the video: evenly spaced pale dots at rest; a restrained traveling cluster near the cursor; no whole-background movement. Check pointer drag from front to back and back to front, short drag cancellation, direct flip button, Copy email success/failure, Tab order, focus rings, `prefers-reduced-motion`, and narrow-screen scrolling. Verify no horizontal scrolling or clipped controls. The page is finished when all required content remains legible through motion, theme changes, and mobile layout.

The reference clip cannot supply pixel positions for the card itself. Use the measurements and tokens above as the implementation target; treat the clip as the motion and background target.
