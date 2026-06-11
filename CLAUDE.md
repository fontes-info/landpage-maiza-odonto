# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Next.js, port 3000)
npm run build    # production build
npm run lint     # ESLint via eslint.config.mjs
```

There are no tests in this project.

## Architecture

Single-page landing site for a dental practice (Dra. Maiza Dias Oliveira). Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **GSAP 3** for scroll animations.

### Page structure

All visible content lives in `app/page.tsx` as a single RSC with five `<section>` elements (`#home`, `#sobre`, `#especialidades`, `#resultados`, `#contato`) plus a `<footer>`. The page imports two client components:

- `app/components/Nav.tsx` — fixed navbar that hides until scroll, tracks the active section via `IntersectionObserver`, and has a mobile hamburger menu.
- `app/components/AnimationsProvider.tsx` — renders nothing (`return null`), exists only to run GSAP scroll animations via `useGSAP`. Animations target elements by section `id` + CSS class (e.g. `.anim-hero`, `.anim-sobre-photo`). If you add a new animated element, add the CSS class in `page.tsx` and the corresponding `gsap.fromTo` call in `AnimationsProvider.tsx`.

### Data

`app/data.ts` exports `NAV_LINKS` — the single source of truth for navigation labels/anchors, consumed by both `Nav` and the footer.

### Styling

Tailwind v4 (PostCSS plugin, no `tailwind.config` file). Brand colors are hardcoded as Tailwind arbitrary values throughout:
- `#7B1D3A` — primary maroon
- `#C09040` — gold accent

### Contact / WhatsApp

The WhatsApp CTA URL (`WHATSAPP_URL`) is defined at the top of `app/page.tsx`. A contact form exists in the file but is commented out; only contact info cards are rendered.
