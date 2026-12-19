# Personal profile card

A responsive profile page built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui. Profile content is adapted from [singhaman.me](https://singhaman.me/). The light/dark toggle remembers the visitor's choice in local storage and otherwise follows the system preference.

Drag the badge or its AveFold wordmark to swing the lanyard. The metallic reflection follows the badge’s position and rotation through release. Tap the badge, drag horizontally at least 70 pixels, or use **Flip card** and **Show profile** to turn it over. Enter and Space work on the focused badge and buttons. Vertical swipes scroll the page.

The embossed dots follow a mouse pointer, hold their shape while it rests, and settle when it leaves. Touch devices keep the grid still. Reduced motion also disables the swing and switches faces instantly.

The back links to the portfolio and resume. **Copy email** confirms a successful copy for two seconds. If clipboard access fails, select the address or open it in your mail app.

## Run locally

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Verify and build

```bash
bun run lint
bun run build
```

`bun run build` writes the production site to `dist/`. To preview it locally, run `bun run preview`.

For the gesture, focus, and clipboard self-check, run the contents of `profile.check.js` in the browser console on a fresh page with motion enabled.

## Handoff

- Edit the profile text and skill names in `src/App.tsx`; keep them in sync with [singhaman.me](https://singhaman.me/).
- Adjust layout in `src/App.css`, lanyard physics in `src/components/ui/lanyard-badge.tsx`, and metallic colors in `src/lib/foil.ts`. The original artwork is `avefold-wordmark.png`.
- The shadcn theme tokens and global styles are in `src/index.css`; shadcn components are in `src/components/ui/`.
- The theme preference uses the `theme` local storage key (`light` or `dark`).
