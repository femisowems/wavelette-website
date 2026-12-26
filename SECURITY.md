# Security Policy

## Reporting a vulnerability

Please report security issues privately — do not open a public issue.

- Preferred: GitHub private vulnerability reporting on
  `femisowems/wavelette-website` (Security tab → "Report a vulnerability"),
  once enabled on the repository.
- Include: what you found, how to reproduce it, and the impact you believe
  it has. A proof of concept against your own deployment or localhost is
  ideal.

You will get an acknowledgement and an assessment. Please give a reasonable
window to fix before public disclosure.

## Security model (what to test against)

This is a static concept site with no accounts, no database, and no
server-side storage:

- Forms, newsletter, and the Calendly-style booking are labelled mocks —
  nothing is sent, stored, or booked.
- No analytics, no tracking pixels, no environment secrets.
- The site is marked `noindex` and must not be presented as Wavelette's
  live site.
