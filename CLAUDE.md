# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static marketing site for **invoicelance** (Dutch-focused invoicing SaaS). Built with Astro 6 + Tailwind v4 + TypeScript strict. Output is fully static and deploys to `www.invoicelance.net` (custom domain via `public/CNAME`). The actual product app lives at a separate origin (`PUBLIC_APP_URL`, default `https://app.invoicelance.net`) — this repo only contains the public landing pages.

## Commands

Node 20 (see `.nvmrc`). Package manager is npm (lockfile is `package-lock.json`).

- `npm run dev` — local dev server (Astro)
- `npm run build` — static build to `dist/`
- `npm run preview` — serve the built site
- `npm run check` — type-check `.astro` files via `@astrojs/check` (no separate lint/test setup)

There is no test suite. There is no linter beyond `astro check`.

## Configuration

- `astro.config.mjs` sets `output: 'static'`, `trailingSlash: 'never'`, `site: 'https://www.invoicelance.net'`, and registers the `@astrojs/sitemap` integration. Tailwind is wired via the `@tailwindcss/vite` plugin (Tailwind v4 — no `tailwind.config.js`).
- Public env vars (read at build time): `PUBLIC_SITE_URL`, `PUBLIC_APP_URL`. Both have fallbacks in `src/config/site.ts`. `supportEmail` is hard-coded there too — change in one place.

## Architecture

### Page structure pattern

Every page in `src/pages/` follows the same shape and you should match it when adding new pages:

```astro
---
import PublicLayout from '../layouts/PublicLayout.astro';
import BaseHead from '../layouts/BaseHead.astro';
import { siteUrl } from '../config/site';
---
<PublicLayout activePage="pricing">
    <BaseHead slot="head" title={...} description={...} url={`${siteUrl}/pricing`} />
    ...
</PublicLayout>
```

Two non-obvious requirements:

1. **`BaseHead` must be passed via `slot="head"`** — `PublicLayout.astro` renders the `<html>`/`<head>` shell and uses a named slot for head content. Forgetting `slot="head"` silently puts meta into `<body>`.
2. **`activePage` is a typed union** (`'home' | 'pricing' | 'terms' | 'privacy' | 'about' | 'contact'`) used by both `PublicLayout` and `PublicNav` for nav highlighting. To add a new top-level page, extend the union in **both** `src/layouts/PublicLayout.astro` and `src/components/PublicNav.astro`.

`BaseHead` accepts an optional `jsonLd` prop and emits a `<script type="application/ld+json">` when provided (see `src/pages/index.astro` for an example).

### Theming

Light/dark theming is class-based (`.dark` on `<html>`), driven by `localStorage.appearance` with values `'light' | 'dark' | 'system'`. The flicker-free toggle is `src/components/ThemeInit.astro`, an `is:inline` script that runs before paint and is included from `BaseHead`. The matching `<style is:inline>` block in `BaseHead` sets the raw background color so even the pre-CSS paint matches the theme.

Tailwind v4 tokens live in `src/styles/global.css`:

- Color tokens are CSS variables defined under `:root` and `.dark` (oklch values).
- The `@theme { --color-foo: var(--foo); }` block exposes those variables to Tailwind utilities (`bg-background`, `text-foreground`, `border-border`, `bg-primary`, etc.).
- `@custom-variant dark (&:is(.dark *))` wires the `dark:` variant to the class strategy.

When adding colors or tweaking the palette, update **both** the `:root`/`.dark` variable definitions **and** the `@theme` mapping — utilities only see what's mapped in `@theme`.

### Components and icons

Reusable pieces are in `src/components/` (`PublicNav`, `Footer`, `ThemeInit`, `AppLogoIcon`). Icons come from `@lucide/astro` — import named icons (`import { Zap } from '@lucide/astro'`) and render as components.

### Legal pages

`terms.astro` and `privacy.astro` use a `.prose-legal` component class defined in `global.css` (`@layer components`) instead of pulling in `@tailwindcss/typography`. Match that class when adding similar long-form content rather than hand-styling each heading.
