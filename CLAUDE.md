# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — production build (outputs to `dist/`)
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint (flat config in `eslint.config.js`)

There is no test runner configured in this project (no test script, no test files).

## Architecture

This is a single-page, single-route marketing site (Nova Gaming / "Zentry") built with Vite + React 18, styled with Tailwind, and animated with GSAP. There is no router — `App.jsx` simply stacks section components vertically:

```
Navbar → Hero → About → Features → Story → Contact → Footer
```

Each section in `src/components/` is a self-contained, top-level component with its own GSAP animations; there is no shared layout system or page abstraction beyond this list in `App.jsx`.

### Animation conventions

- GSAP is the animation engine throughout, always paired with `ScrollTrigger` (`gsap.registerPlugin(ScrollTrigger)` at the top of any file that uses scroll-based animation).
- Prefer `useGSAP` (from `@gsap/react`) for scroll/mount-driven animations — it auto-cleans up on unmount/dependency change. `AnimatedTitle.jsx` is the one exception, using a manual `gsap.context()` + `ctx.revert()` in a `useEffect` cleanup — follow whichever pattern is already used in the file you're editing rather than mixing both.
- Interactive/pointer-driven animations (tilt, parallax-on-hover) are done imperatively with `gsap.to(ref.current, {...})` inside plain mouse event handlers rather than through `useGSAP`, e.g. `Features.jsx`'s `BentoTilt`, `Story.jsx`'s `FloatingImage`, `VideoPreview.jsx`.
- Animation targets are frequently selected by DOM `id`/class string (e.g. `"#video-frame"`, `".animated-word"`) rather than refs, so element `id`s and utility classes in `index.css`/component JSX are load-bearing — don't rename them without checking for matching GSAP selectors.

### Styling

- Tailwind utility classes are used directly in JSX; reusable multi-utility combos are extracted into custom classes under `@layer utilities` in `src/index.css` (e.g. `.hero-heading`, `.bento-tilt_1`, `.story-img-mask`, `.absolute-center`). When a class name shows up in both a component and `index.css`, treat `index.css` as the source of truth for its definition.
- Conditional/merged class names go through `clsx` (see `Button.jsx`, `Navbar.jsx`, `AnimatedTitle.jsx`), not template strings.
- Custom fonts (`zentry`, `general`, `circular-web`, `robert-medium`, `robert-regular`) are declared via `@font-face` in `index.css` and registered as Tailwind `fontFamily` keys in `tailwind.config.js` — both must stay in sync if fonts change.
- Custom color tokens (`blue.50/75/100/200/300`, `violet.300`, `yellow.100/300`) live in `tailwind.config.js` under `theme.extend.colors` — prefer these over arbitrary hex values in new markup.

### Assets

- Static media (`public/videos/*.mp4`, `public/img/*.webp`, `public/audio/loop.mp3`) is referenced by root-relative path (e.g. `videos/hero-1.mp4`, `/img/logo.png`) and loaded directly by components — there's no asset pipeline/import for these; adding a new video/image means dropping the file in `public/` and referencing its path as a string.
- `Hero.jsx` gates rendering on a `loading` state that flips once `totalVideos - 1` videos have fired `onLoadedData` — if you add/remove a hero video, update `totalVideos` accordingly.
