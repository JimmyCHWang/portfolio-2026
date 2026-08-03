# Portfolio Initialization Implementation Plan

## Architecture

Use a pnpm workspace with an Astro static site in `web/`, containerized XeLaTeX sources in `resume/`, and local orchestration scripts in `scripts/`. Astro renders content-first pages; React is limited to interactive controls such as mobile navigation and theme selection.

## Delivery sequence

1. Establish Node 26.5.0, pnpm 11, formatting, linting, type-checking, test, and build configuration.
   Add `.worktreeinclude` for ignored local settings and an idempotent `pnpm setup:worktree` command that restores lockfile-pinned dependencies and the Playwright browser through shared package caches.
2. Add a reproducible Docker/XeLaTeX pipeline that generates and validates `resume-zh.pdf` and `resume-en.pdf` before every site build.
3. Implement typed locale helpers, content schemas, localized layouts, listing/detail routes, theme handling, navigation, SEO metadata, sitemap, robots, and accessible empty states.
4. Add unit tests for locale, translation fallback, theme, and content schemas; add Playwright and axe coverage for localized routes, mobile navigation, theme persistence, resume downloads, and horizontal overflow.
5. Add local-only Cloudflare Direct Upload, preview deployment, custom-domain registration, and domain-status commands.
6. Run the complete verification suite and review the final diff against the specification.

## Required commands

- `pnpm dev`: build resumes, then start Astro.
- `pnpm build`: build resumes, then the static site.
- `pnpm verify`: formatting, lint, unit tests, type checks, full build, and browser tests.
- `pnpm cf:login`: authenticate Wrangler locally.
- `pnpm cf:init`: create the Direct Upload project.
- `pnpm cf:domain:add`: register `portfolio.jimmychwang.com` using local environment credentials.
- `pnpm cf:domain:status`: inspect custom-domain and certificate state.
- `pnpm deploy:preview`: verify and upload a preview deployment.
- `pnpm deploy`: verify and upload production assets.

## Security constraints

No secrets, local paths, personal contact data, employer data, generated PDFs, or build artifacts may be committed. The custom-domain token should have only Cloudflare Pages Write permission.
