# Contributing

Thanks for helping improve this Wavelette website concept by StarterDev.
It is a private concept repository: contributions that keep it fast,
accessible, and honest about what is sample content are the most valuable.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm start
```

No environment variables or secrets are needed. The live concept is at
https://wavelette-website.vercel.app (marked `noindex`).

## Branch model

- `main` — production. Vercel deploys from here.
- `feature/<slug>`, `fix/<slug>`, `docs/<slug>` — short-lived branches,
  merged back by pull request. Head branches are deleted after merge.

## Commits and pull requests

- Conventional, scoped commits: `feat(footer): centre the reduced footer`,
  `fix(menu): centre the mega menu under the nav`.
- PR commits carry the Copilot co-author trailer, per the maintainer's
  standing instruction:

  ```
  
  ```

- Fill in the PR template: summary, screenshots for UI changes (desktop +
  phone), test plan, accessibility checks, rollback notes.
- Keep PRs focused. Copy corrections are perfect small PRs.

## Ground rules

- **Honesty over magic.** Sample pricing, anonymised work formats, sample
  blog/events, and placeholder contacts (hello@wavelette.io, LinkedIn,
  Calendly) stay labelled. Never invent clients, metrics, testimonials, or
  credentials. Compliance language is HIPAA-aligned / BAA-covered only —
  there is no official "HIPAA certification".
- **Concept labelling stays** until a real launch is approved: `noindex`,
  "Concept by StarterDev — not the live site", forms send nothing, booking
  books nothing.
- **Brand rules.** Her logo shape is untouched, never with a background
  behind it: dark-green (#0B4D3A) on light surfaces, original mint
  (#15EDA3) on dark. Seamless header, centred nav, Footer B centred,
  CTA + newsletter + footer within one desktop screen.
- **Accessibility is a feature.** Keyboard reachable, visible focus,
  labelled controls, reduced-motion paths, WCAG-conscious contrast,
  phone-first with large tap targets and 0px horizontal overflow.

## Licence

By contributing, you agree your contributions are licensed under the MIT
Licence (see `LICENSE`).
