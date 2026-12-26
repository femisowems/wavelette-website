# Wavelette Website — Editorial Concept

A production-code concept website for Wavelette (cloud consultancy for health, research & regulated teams), designed and built by StarterDev. **This is a concept, not Wavelette's live site.** It is marked `noindex`, sample pricing/content is labelled, forms send nothing, and the Calendly booking is a labelled mock (placeholder `calendly.com/wavelette`). No client names, metrics, or testimonials are invented; compliance language is HIPAA-aligned / BAA-covered only.

The Editorial direction: warm off-white paper, deep/dark-green (#0B4D3A) primary with mint (#15EDA3) accent, serif headlines (Fraunces), animated pipeline motif, seamless transparent header with the logo sitting directly on the page (dark-green logo on light surfaces, original mint logo on dark surfaces, never with a background behind it).

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · custom CSS design system (no UI framework) · `next/font` (Fraunces + Public Sans).

## Pages

Home (hero, pipeline strip, manifesto + stats, industries, pull-quote, 9 services, process, pricing, insights, book + FAQ) · Services index + 9 service detail pages · Industries index + 3 detail pages (Health, Research, Regulated) · Process · Engagements/Pricing (sample-labelled) · Work (3 anonymised sample formats + detail pages) · About · Blog/Insights (filter/search + 6 article pages) · Upcoming Shows/Events (sample-labelled) · FAQ · Contact/Book (qualify form + Calendly mock) · Privacy/Terms placeholders · 404.

Features: mega menu (keyboard accessible), phone accordion menu, breadcrumbs, scroll reveals, count-ups, marquee proof strip, animated pipeline SVG, sticky mobile CTA after hero, `prefers-reduced-motion` support, AA-minded contrast, phone-first layout.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Deploy

Live concept: https://wavelette-website.vercel.app — deployed on Vercel (production branch `main`). Private repository: `femisowems/wavelette-website`. No environment variables or secrets are required. Before any real launch: confirm pricing, bio/credentials, contact email and Calendly link (LinkedIn: https://www.linkedin.com/company/wavelette/), event listings, and legal pages; remove `noindex` (metadata in `app/layout.tsx`, `app/robots.ts`, and the `X-Robots-Tag` header in `next.config.ts`); wire the form and Calendly embed to real accounts; add analytics only with consent handling.

## Brand assets

`public/wavelette-logo.svg` — dark-green (#0B4D3A) logo for light surfaces. `public/wavelette-logo-mint.svg` — original mint logo for dark surfaces. `public/favicon.svg` — mark-only favicon. The slight cutoff on the mark is part of the original logo and is preserved.

## Licence

MIT — see `LICENSE`. Concept and code by StarterDev; Wavelette name and logo belong to Wavelette.
