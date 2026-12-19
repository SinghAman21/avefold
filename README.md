# AveFold profile

A responsive profile badge built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui. The page uses a hanging lanyard, an AveFold wordmark with a metallic finish, and an interactive dot background.

The artwork uses custom letter shapes. The page uses the closest open font selected from its rounded geometric forms, Poppins. Font files and their Open Font License are in `src/assets/fonts/`.

## Edit the content

All profile details are in [`src/content/profile.ts`](src/content/profile.ts). Change the name, role, location, headline, bio, email, skills, portfolio URL, or resume URL there. The header, card, mail link, and copy button all use those values.

Replace [`src/assets/avefold-wordmark.png`](src/assets/avefold-wordmark.png) to change the logo. Keep the image's transparent background and 564 × 150 aspect ratio so the metallic canvas follows its shape. The artwork is imported by `src/content/profile.ts`. Change `logoAlt` there if the company name changes. Update the page title and description in `index.html` when changing the name or role.

The card markup is in `src/components/profile/ProfileBadge.tsx`. Its contact and clipboard controls are in `src/components/profile/Contact.tsx`. The dot renderer and its motion settings are in `src/components/profile/Dots.tsx`. Shared page styles are in `src/App.css`, lanyard physics are in `src/components/ui/lanyard-badge.tsx`, and the metal effect is in `src/lib/foil.ts`.

The design briefs and original wordmark effect reference are in `plans/`.

## Interaction

Drag the badge to swing it. The metallic reflection responds to its position and rotation. Tap the badge, drag horizontally at least 70 pixels, or use **Flip card** and **Show profile** to turn it over. Enter and Space work on the focused badge and buttons. Vertical swipes scroll the page.

The dots follow a fine pointer, sway subtly while it rests, and return home when it leaves. Touch devices show the still grid. Reduced motion disables the swing and dot movement and makes the button flip instant.

The back links to the portfolio and resume. **Copy email** confirms a successful copy for two seconds. If clipboard access fails, the address remains selectable and linked to a mail app. The light and dark toggle stores an explicit choice in local storage and otherwise follows the system preference.

## Run and verify

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run dev
bun run lint
bun run build
```

The production build is written to `dist/`. Run `bun run preview` to inspect it. For the gesture, focus, and clipboard self-check, run the contents of `tests/profile.check.js` in the browser console on a fresh page with motion enabled.
