# AveFold profile card

Aman Singh’s responsive profile takes the form of a hanging ID badge. The front shows his role and technical skills. Flip it over to read his bio, copy his email, or open his portfolio and résumé.

Built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Run locally

Install [Bun](https://bun.sh/), then run these commands from the project root.

```sh
bun install
bun run dev
```

Open the local URL printed in the terminal.

## Try the card

- Drag the badge and release it to watch it swing. The reflections on the wordmark and metal clips shift as the badge moves.
- Tap the badge, drag it horizontally at least 70 pixels, or use the flip button to switch sides. With the badge focused, press Enter or Space.
- Choose light or dark mode. The page starts with your system preference and remembers your choice in this browser.
- Move the pointer across the background. Nearby dots move away and gently sway while the pointer rests. Touch devices show a still grid.

With reduced motion enabled, the badge stays still, flips are instant, and the dots stop moving.

## Customize the profile

| What to change | Where to edit |
| --- | --- |
| Name, role, skills, bio, email, links, and logo alt text | [profile.ts](src/content/profile.ts) |
| Wordmark | Replace [avefold-wordmark.png](src/assets/avefold-wordmark.png) with a transparent PNG at the same 564 × 150 proportions |
| Page title, description, and sharing metadata | [index.html](index.html) |
| Browser icon and sharing image | [favicon.svg](public/favicon.svg) and [banner.png](public/banner.png) |
| Card layout and contact controls | [ProfileBadge.tsx](src/components/profile/ProfileBadge.tsx) and [Contact.tsx](src/components/profile/Contact.tsx) |
| Badge motion and metallic reflections | [lanyard-badge.tsx](src/components/ui/lanyard-badge.tsx), [foil.ts](src/lib/foil.ts), and [App.css](src/App.css) |
| Dot spacing, repulsion, and sway | [Dots.tsx](src/components/profile/Dots.tsx) |

The [fonts directory](src/assets/fonts/) contains Poppins and its license. The [plans directory](plans/) holds the design briefs and original wordmark reference.

## Verify the build

```sh
bun run lint
bun run build
bun run preview
```

The build type-checks the project and writes the production files to `dist/`. Open the preview URL to inspect the result.

To check gestures, keyboard focus, and clipboard behavior, load a fresh page with motion enabled and run the contents of [profile.check.js](tests/profile.check.js) in the browser console.

## Browser tests

With Node.js and Bun installed, download the Playwright browsers once and run the suite.

```sh
bunx playwright install chromium firefox webkit
bun run test
```

On Linux, if Playwright reports missing system libraries, run `bunx playwright install-deps` with administrator privileges.

Playwright starts Vite on port 5186 and runs [six tests](tests/profile.spec.ts) in Chromium, Firefox, and WebKit. They cover desktop content, theme persistence, keyboard focus with reduced motion, contact actions, mobile taps, and drag recovery. Mobile tests use a simulated touch viewport. Clipboard success and denial are simulated, and external links are checked without visiting them.

For a single browser, run `bun run test --project=chromium`. Failed tests save screenshots, videos, and traces under `test-results/`.
