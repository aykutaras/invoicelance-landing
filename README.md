# invoicelance — landing site

Marketing site for [invoicelance](https://www.invoicelance.net), a simple invoicing tool for Dutch freelancers and small businesses. The actual product app lives at a separate origin (`https://app.invoicelance.net`); this repo only contains the public landing pages.

## Stack

- [Astro 6](https://astro.build/) — static-site generator
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/postcss`
- TypeScript (strict)
- [`@lucide/astro`](https://lucide.dev/) icons
- Deployed to GitHub Pages with a custom domain

## Quick start

Requires Node 20 (see `.nvmrc`). Use `nvm use` if you have nvm installed.

```sh
npm install
npm run dev        # http://localhost:4321
```

### Scripts

| Command           | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Local dev server with hot reload                   |
| `npm run build`   | Static build to `dist/`                            |
| `npm run preview` | Serve the built site                               |
| `npm run check`   | Type-check `.astro` files via `@astrojs/check`     |

There is no test suite or separate linter — `astro check` covers type-checking.

## Project structure

```
src/
├── components/    # Reusable Astro components (PublicNav, Footer, ThemeInit)
├── config/        # site.ts — siteUrl, appUrl, supportEmail
├── layouts/       # PublicLayout, BaseHead
├── pages/         # Routes: index, about, pricing, contact, terms, privacy, 404
└── styles/        # global.css — Tailwind tokens & .prose-legal
public/            # Static assets (favicons, logos, robots.txt, CNAME)
```

Adding a new top-level page? See `CLAUDE.md` for the page-creation pattern (slot wiring, the `activePage` union, Tailwind v4 token rules).

## Environment variables

Both vars have production fallbacks in `src/config/site.ts`, so you don't need to configure anything for a normal build.

| Variable          | Default                          | When to override                |
| ----------------- | -------------------------------- | ------------------------------- |
| `PUBLIC_SITE_URL` | `https://www.invoicelance.net`   | Pointing canonical URLs locally |
| `PUBLIC_APP_URL`  | `https://app.invoicelance.net`   | Pointing CTAs at staging        |

To override locally, create a `.env` at the repo root (gitignored). For CI overrides use **Settings → Secrets and variables → Actions → Variables** (not Secrets — these are `PUBLIC_*`).

## Deployment

Pushes to `main` are deployed to GitHub Pages by `.github/workflows/deploy.yml`. The workflow uses the official `withastro/action` to build and `actions/deploy-pages` to publish.

The custom domain is bound via `public/CNAME` (copied to `dist/CNAME` on build). To change the domain, edit that file and update the matching `A`/`CNAME` DNS records.

### One-time GitHub setup

1. Push the repo to GitHub.
2. **Settings → Pages → Build and deployment → Source**: set to **GitHub Actions**.
3. (Optional) **Settings → Pages → Custom domain**: confirm `www.invoicelance.net` and tick **Enforce HTTPS**.

## License

[MIT](./LICENSE)
