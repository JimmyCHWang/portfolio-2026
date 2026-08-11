# TikTok Shop Agency Platform Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the approved bilingual TikTok Shop agency platform case study and convert the TikTok screenshot directory to WebP-only assets.

**Architecture:** Reuse the existing Astro work Content Collection, localized static routes, project cards, detail template, confidentiality notice, and external-link UI. Author two localized MDX entries with responsive static figures; add only shared prose image styling and no new schema, component API, dependency, or hydration boundary.

**Tech Stack:** Astro 7, MDX, React metadata, TypeScript, CSS, Vitest, Playwright, axe, and `cwebp`.

## Global Constraints

- Follow `specs/tiktok-shop-agency-platform-spec.md` as the authoritative content and confidentiality source.
- Delete every PNG under `web/public/assets/work/tiktok/` only after converting the two remaining LIVE App screenshots.
- Keep exactly four WebP assets; do not recreate `tt-agency-ttspc`.
- Publish both entries with `featured: true`, `draft: false`, and `confidential: true`.
- Do not add a cover image, schema field, component prop, client hydration, dependency, deployment action, or GitHub Action.
- Do not stage `.DS_Store`, deploy, or push.

---

### Task 1: Convert and verify TikTok image assets

- [ ] Add a failing asset test for four non-empty WebP files, expected dimensions, and zero PNG files.
- [ ] Run the focused test and confirm it fails because the two LIVE App WebP files are missing and PNG files remain.
- [ ] Convert both LIVE App PNG files with `cwebp -q 84 -m 6 -metadata none`.
- [ ] Decode and dimension-check all four WebP files, then delete every TikTok PNG.
- [ ] Run the focused asset test and confirm it passes.
- [ ] Commit as `Optimize TikTok portfolio assets` without staging specs or `.DS_Store`.

### Task 2: Add failing content and browser coverage

- [ ] Extend the work source test for bilingual metadata, strict localization, official links, approved sections, WebP references, and escaped metrics.
- [ ] Run the focused Vitest test and confirm it fails because the MDX entries are absent.
- [ ] Extend Playwright route, accessibility, publication, localization, image, official-link, confidentiality, canonical, and mobile-overflow coverage.
- [ ] Build and run the focused Playwright tests; confirm the new case is absent.

### Task 3: Publish bilingual case-study content

- [ ] Create `tiktok-shop-agency-platform.zh.mdx` and `tiktok-shop-agency-platform.en.mdx` from the approved spec.
- [ ] Add responsive `.prose-content` figure, image, and caption styles using existing design tokens.
- [ ] Run focused Vitest, build the expected 11 pages, and run focused Playwright.
- [ ] Format the touched text files and run `pnpm verify` plus `git diff --check`.
- [ ] Stage only the specs, four WebP files, two MDX files, shared style, and tests.
- [ ] Commit as `Add TikTok Shop agency platform case study`.
