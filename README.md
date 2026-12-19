# Personal profile card

A responsive profile page built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui. Profile content is adapted from [singhaman.me](https://singhaman.me/). The light/dark toggle remembers the visitor's choice in local storage and otherwise follows the system preference.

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

## Handoff

- Edit the profile text and skill names in `src/App.tsx`; keep them in sync with [singhaman.me](https://singhaman.me/).
- Adjust layout and decorative styles in `src/App.css`.
- The shadcn theme tokens and global styles are in `src/index.css`; shadcn components are in `src/components/ui/`.
- The theme preference uses the `theme` local storage key (`light` or `dark`).
