# Portfolio Initialization Specification

## Product goal

Build a bilingual, recruiter-focused static portfolio with a concise landing page, optional project case studies, and downloadable Chinese and English resumes. The first release is a neutral, accessible foundation without personal history, employer details, contact data, or fabricated project content.

## Public experience

- Chinese is served at `/`; English is served under `/en/`.
- The home page contains, in order: summary, featured professional work, featured personal interests, education, skills and achievements, and contact links.
- Professional and interest projects have localized listing and detail routes.
- Every page exposes both resume downloads regardless of the active locale.
- The interface supports mobile navigation, keyboard interaction, reduced motion, and `light` and `dark` themes. It saves the system preference on the first visit or when migrating a legacy `system` value. Later visits use the saved theme.
- Published resume downloads use the public PDFs. The personal Chinese PDF with optional private contact details is built locally and kept outside the website output.
- Missing project translations never mix languages. The locale switch falls back to the corresponding listing page.

## Content policy

- Professional work supports public and anonymized cases.
- Organization, role, images, and external links are optional.
- Draft entries are excluded from generated routes.
- No real employment, education, contact, or project data is included during initialization.

## Delivery and hosting

- Production URL: `https://portfolio.jimmychwang.com`.
- Cloudflare Pages project: `portfolio-jcarlson-2026`.
- Builds and deployments are initiated locally through pnpm, Docker, and Wrangler.
- GitHub Actions and Cloudflare Git integration are explicitly out of scope.
- Cloudflare credentials remain local and are never committed.

## Privacy boundary

This specification intentionally excludes conversation identifiers, local absolute paths, credentials, private contact details, unconfirmed employer names, internal project names, and NDA-protected information.
