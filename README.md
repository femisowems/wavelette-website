# Wavelette Website — Editorial Concept

A production-code concept website for Wavelette, a cloud consultancy for health, research and regulated teams. Designed and built by StarterDev, live at [wavelette.starterdev.com](https://wavelette.starterdev.com).

> Note: this is a concept site, not Wavelette's live website. It is `noindex`, some content (pricing, events, case formats, booking) is sample data, and forms do not send. No client names, metrics or testimonials are invented, and compliance language stays precise: HIPAA-aligned architecture on BAA-covered services.

## Design direction

The **Editorial** direction:

- Warm off-white paper, deep green `#0B4D3A` primary, mint `#15EDA3` accent
- Serif headlines (Newsreader), Public Sans body, IBM Plex Mono for labels and breadcrumbs
- Animated pipeline motif, marquee proof strip, scroll reveals and count-ups
- Seamless static header that scrolls away; the logo sits directly on the page with no background behind it — dark-green logo on light surfaces, mint logo on dark surfaces
- Home keeps a mint dotted gradient wash behind header and hero; inner pages are plain paper
- **Light-only**: `color-scheme: light only` is forced. No dark mode or toggle; OS `prefers-color-scheme` is ignored

Inner pages share one template: caps-mono breadcrumbs, claim headlines with italic green emphasis, tick-list prose, dark sticky asides, rounded dark CTA bands, newsletter block and a centred footer.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19, custom CSS design system — no UI framework |
| Language | TypeScript |
| Fonts | `next/font` — Newsreader, Public Sans, IBM Plex Mono |
| Content | Typed data in `lib/data.ts` — no CMS, no database |
| Hosting | Vercel |
| CI | GitHub Actions (`.github/workflows/ci.yml`) |

No environment variables or secrets are required to run or deploy the site.

## Pages

| Route | What it covers |
| --- | --- |
| `/` | Hero, pipeline strip, manifesto and stats, industries, pull-quote, services, process timeline, pricing, insights, booking and FAQ |
| `/services` | Index of 9 services |
| `/services/[slug]` | Service detail — pain points, deliverables, outcome |
| `/industries` | Index of 3 sectors |
| `/industries/[slug]` | Health & Clinical Teams · Research & Genomics · Regulated & Enterprise-Bound |
| `/process` | How an engagement runs, step by step |
| `/engagements` | Engagement models and pricing cards |
| `/work` | Overview plus 3 anonymised case formats (regulated data platform, cloud cost reset, AI-ready foundations) |
| `/about` | About and leadership |
| `/blog` | Article index with filter and search |
| `/blog/[slug]` | Article pages — 3 published, 3 scheduled for Jan–Mar 2027 |
| `/events` | Upcoming shows and events |
| `/faq` | Frequently asked questions |
| `/contact` | Qualify form and booking |
| `/privacy`, `/terms` | Legal pages |
| — | Branded 404 (`app/not-found.tsx`) |

### Services

Cloud Architecture & System Design · DevOps, CI/CD & Infrastructure as Code · Cloud Migrations & App Modernization · Site Reliability Engineering · Cloud Billing & Cost Optimization · Cloud Monitoring & Logging · Software Engineering · Data Pipeline Enhancements · AI & Agentic Integrations.

## Features

- Wide hover-intent mega menus, keyboard accessible, with a phone accordion menu
- Breadcrumbs on inner pages
- Animated pipeline SVG, marquee strip, scroll reveals, count-up stats
- Sticky mobile call-to-action
- Blog filter/search and scheduled posts
- `prefers-reduced-motion` support
- AA-minded contrast, phone-first layout (audited at 390px and 360px, 44px+ tap targets)
- SEO metadata with Open Graph and Twitter cards, kept `noindex, nofollow` while this is a concept (metadata, `app/robots.ts`, and the `X-Robots-Tag` header in `next.config.ts`)

## Project structure

```text
app/            Routes (App Router), layout, globals.css, robots.ts, 404
components/     Header, Footer, Booking, Pricing, BlogIndex, shared UI
lib/data.ts     All site content: services, industries, posts, work, events
public/         Logo variants and favicon
.github/        CI workflow
```

Most copy changes are a one-file edit in `lib/data.ts`; page layout lives in `app/`, shared chrome in `components/`, and the design system in `app/globals.css`.

## Run locally

Requires Node.js 22 (matching CI).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npx tsc --noEmit  # typecheck (what CI runs)
```

## Deploy

- Live concept: https://wavelette.starterdev.com (Cloudflare CNAME `wavelette` → `cname.vercel-dns.com`, DNS-only)
- Also at https://wavelette-website.vercel.app
- Vercel deploys automatically from `main`; Wavelette's own domain and DNS are untouched

### Branch and PR workflow

`main` is protected: pull request required, 0 approvals, CI `build` check required (typecheck + production build), branch must be up to date, no bypass, force-push or deletion, and head branches auto-delete on merge.

Work lands on short-lived `feature/<slug>`, `fix/<slug>` or `docs/<slug>` branches, one per PR, with a Copilot co-author trailer on commits:

```text

```

## Brand assets

| File | Use |
| --- | --- |
| `public/wavelette-logo.svg` | Dark-green logo for light surfaces |
| `public/wavelette-logo-mint.svg` | Original mint logo for dark surfaces |
| `public/favicon.svg` | Mark-only favicon |

The slight cutoff on the mark is part of the original logo and is preserved.

## Before any real launch

- Confirm pricing, founder bio/photo/credentials, contact email, booking link, event listings and legal pages
- Wire the contact form and booking embed to real accounts
- Remove `noindex` (metadata in `app/layout.tsx`, `app/robots.ts`, `X-Robots-Tag` in `next.config.ts`)
- Add analytics only with consent handling

## Licence

MIT — see `LICENSE`. Concept and code by StarterDev; the Wavelette name and logo belong to Wavelette.
