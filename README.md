# Wavelette Website — Editorial Concept

A production-code concept website for Wavelette (cloud consultancy for health, research & regulated teams), designed and built by StarterDev. **This is a concept, not Wavelette's live site.** It is marked `noindex`, sample pricing/content is labelled, forms send nothing, and the Calendly booking is a labelled mock (placeholder `calendly.com/wavelette`). No client names, metrics, or testimonials are invented; compliance language is HIPAA-aligned / BAA-covered only.

The Editorial direction: warm off-white paper, deep/dark-green (#0B4D3A) primary with mint (#15EDA3) accent, serif headlines (Newsreader), animated pipeline motif, seamless static header (scrolls away) with the logo sitting directly on the page (dark-green logo on light surfaces, original mint logo on dark surfaces, never with a background behind it). Home keeps the mint dotted gradient wash behind header + hero; every inner page is plain paper header + hero with no green overlay. **Light-only site**: `color-scheme: light only` is forced — no dark mode, no toggle, OS `prefers-color-scheme` is ignored on desktop and mobile.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · custom CSS design system (no UI framework) · `next/font` (Newsreader + Public Sans + IBM Plex Mono).

## Pages

Home (hero, pipeline strip, manifesto + stats, industries, pull-quote, 9 services, process timeline, Editorial-list pricing on soft white, insights, book + FAQ) · Services index + 9 service detail pages · Industries index + 3 detail pages (Health & Clinical Teams, Research & Genomics, Regulated & Enterprise-Bound) · Process · Engagements (sample-labelled pricing cards) · Work overview + 3 anonymised sample case formats (Regulated data platform, Cloud cost reset, AI-ready foundations) · About & Leadership · Blog (3 published + 3 scheduled Jan/Feb/Mar 2027, filter/search, article pages) · Upcoming Shows/Events (sample-labelled) · FAQ · Contact/Book (qualify form + Calendly mock) · Privacy/Terms placeholders · 404. All pages follow the Editorial mockup template: caps-mono breadcrumbs, claim headlines with italic green, tick-list prose, dark sticky asides, rounded dark CTA bands, newsletter (Variation C) + centred footer.

Features: wide hover-intent mega menus (keyboard accessible), phone accordion menu, breadcrumbs, scroll reveals, count-ups, marquee proof strip, animated pipeline SVG, sticky mobile CTA, `prefers-reduced-motion` support, AA-minded contrast, phone-first layout (390/360px audited, 44px+ tap targets).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Deploy

Live concept: **https://wavelette.starterdev.com** (Cloudflare CNAME `wavelette` → `cname.vercel-dns.com`, DNS-only) and https://wavelette-website.vercel.app — deployed on Vercel (production branch `main`, auto-deploy on merge). Private repository: `femisowems/wavelette-website`. `main` is protected: pull request required, 0 approvals, CI `build` status check required (typecheck + production build, `.github/workflows/ci.yml`), branches up to date, no bypass/force-push/deletion, head branches auto-delete on merge. Work lands via short-lived `feature/`/`fix/`/`docs/` branches + PRs with Copilot co-author trailers. The concept stays `noindex, nofollow` (metadata, `robots.ts`, `X-Robots-Tag`) and Wavelette's own wavelette.io domain/DNS is untouched. No environment variables or secrets are required. Placeholders still to confirm with Wavelette before any real launch: sample pricing (Review from $1,500* / Build from $7,500* / Retainer from $4,000/mo*), founder bio/photo/credentials, `hello@wavelette.io` (labelled placeholder, mailto), Calendly link (labelled to-confirm; LinkedIn is real: https://www.linkedin.com/company/wavelette/), event listings, scheduled blog posts, anonymised work formats, and legal pages; remove `noindex` (metadata in `app/layout.tsx`, `app/robots.ts`, and the `X-Robots-Tag` header in `next.config.ts`); wire the form and Calendly embed to real accounts; add analytics only with consent handling.

## Brand assets

`public/wavelette-logo.svg` — dark-green (#0B4D3A) logo for light surfaces. `public/wavelette-logo-mint.svg` — original mint logo for dark surfaces. `public/favicon.svg` — mark-only favicon. The slight cutoff on the mark is part of the original logo and is preserved.

## Licence

MIT — see `LICENSE`. Concept and code by StarterDev; Wavelette name and logo belong to Wavelette.
