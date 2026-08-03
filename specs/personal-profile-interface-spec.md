# Personal Profile Interface Specification

## Status

Approved design for the structured personal-profile phase. This specification contains no real personal data; actual content will be collected and confirmed separately after implementation.

## Goal

Replace homepage personal-content placeholders with a typed, bilingual data interface that can be populated incrementally. The interface covers public identity, education, skills, achievements, and public contact links while keeping UI translations separate from personal content.

The site must continue to build with an entirely empty profile. Once a record is added, its Chinese and English variants must both be present and valid.

## Scope

This phase includes:

- Public display name, professional headline, and summary.
- Education records.
- Skill groups.
- Achievements.
- Explicitly public links and contact methods.
- Homepage rendering, SEO integration, validation, selectors, and tests for those fields.
- An interactive, confirmation-based content interview after the interface is implemented.

This phase excludes:

- Professional-work content.
- Personal-interest projects.
- Changes to LaTeX resume content or generation.
- New routes or a standalone About page.
- Private drafts, unpublished personal details, or runtime translation.

## Privacy policy

The repository stores public content only. Unconfirmed email addresses, phone numbers, street addresses, private social accounts, and other sensitive information must not be written to Git, even behind a visibility flag.

Personal content enters the repository only after the user has confirmed both the intended public scope and the bilingual wording. The data model intentionally has no `private`, `hidden`, or `publishLater` field.

## Localization policy

Chinese and English are authored content, not runtime translations. The content interview uses this workflow:

1. The user answers in Chinese.
2. The Chinese wording is edited for clarity and recruiting context.
3. An English version is drafted from the confirmed meaning.
4. Both versions are presented together for user approval.
5. Only the approved pair is written to the profile data file.

Selectors return one locale only. Missing translations cause schema validation to fail rather than falling back to or mixing another language.

## Architecture

Use TypeScript data validated by Zod at module load and Astro build time:

```text
web/src/data/profile/
├── schema.ts
├── profile.ts
├── selectors.ts
├── schema.test.ts
└── selectors.test.ts
```

- `schema.ts` defines Zod schemas and inferred public types.
- `profile.ts` contains only confirmed public data. Its initial value is a valid empty profile.
- `selectors.ts` validates the source once and returns a localized, presentation-ready view.
- Tests use synthetic fixtures and never contain real personal details.

UI labels and empty-state messages remain in `web/src/lib/i18n.ts`. Personal facts and authored descriptions must not be stored in that UI dictionary.

## Data model

The root profile contains five independently optional sections:

```ts
interface ProfileSource {
  identity?: Bilingual<IdentityContent>;
  education: EducationSource[];
  skillGroups: SkillGroupSource[];
  achievements: AchievementSource[];
  links: PublicLinkSource[];
}
```

`Bilingual<T>` requires both locales:

```ts
interface Bilingual<T> {
  zh: T;
  en: T;
}
```

### Identity

Localized fields:

- `displayName`
- `headline`
- `summary`

Identity is atomic: it is either absent or complete in both languages.

### Education

Shared fields:

- Stable kebab-case `id`.
- `startedAt` in `YYYY-MM` format.
- Optional `endedAt` in `YYYY-MM` format. Omission means the education is ongoing.
- Optional public HTTPS `url`.

Localized fields:

- `school`
- `degree`
- `field`
- Optional `details`

Education is displayed in reverse chronological order by `endedAt`, treating ongoing education as most recent, and then by `startedAt`.

### Skill groups

Shared fields:

- Stable kebab-case `id`.

Localized fields:

- `title`
- Non-empty `items` array

Skill names may remain identical in Chinese and English when they are established technical names, but both locale arrays must be explicitly authored.

### Achievements

Shared fields:

- Stable kebab-case `id`.
- Optional `date` in `YYYY-MM` format.
- Optional public HTTPS `url`.

Localized fields:

- `title`
- Optional `summary`

Achievements are displayed in reverse chronological order; undated records retain their source order after dated records.

### Public links

Shared fields:

- Stable kebab-case `id`.
- `kind`: `github`, `linkedin`, `email`, `website`, or `other`.
- Public display `label`.
- `url`.

GitHub, LinkedIn, website, and other links require HTTPS. Email links require an explicit `mailto:` URL. Link labels are intentionally shared because they are public names such as “GitHub” or a site name, not UI instructions.

## Validation

Validation runs when the profile module is imported. A validation failure stops type-checking or the Astro build and reports the offending data path.

Rules:

- The empty root profile is valid.
- Every enabled localized entity requires both `zh` and `en`.
- Required text is trimmed and cannot be empty.
- IDs are kebab-case and unique within their section.
- Each skill group contains at least one non-empty item in each locale.
- `endedAt` cannot precede `startedAt`.
- Date strings represent valid calendar months in `YYYY-MM` form.
- Link protocols must match their declared kind.
- No selector performs locale fallback.

## Selectors

The primary interface is:

```ts
getProfile(locale: Locale): LocalizedProfile
```

It returns:

- The selected identity or `undefined`.
- Localized education records in display order.
- Localized skill groups in source order.
- Localized achievements in display order.
- Shared public links in source order.

Returned arrays are new values and must not mutate the source data. Consumers do not access the raw profile object directly.

## Homepage integration

The existing routes and section order remain unchanged.

### Hero

- With no identity, retain the current localized placeholder title and summary.
- With identity, render the display name as the primary heading, followed by the headline and summary.
- Use the localized profile summary for the page description and Open Graph description.

### Education

- Render a compact list of school, degree, field, date range, and optional details.
- Do not add detail pages.
- Show the existing localized empty state when there are no records.

### Skills and achievements

- Keep the existing single homepage section.
- Render skill groups and achievements as two internal regions.
- Omit an internal region and its heading when it has no records.
- Show the existing localized empty state only when both regions are empty.

### Contact

- Render confirmed public links only.
- Open HTTPS links in a new tab with `rel="noreferrer"`.
- Render `mailto:` links without forcing a new tab.
- Show the existing localized empty state when there are no links.

The static content components require no React hydration.

## Components

Keep `HomePage.astro` responsible for composition and data loading. Extract focused static components:

```text
web/src/components/profile/
├── ProfileHero.astro
├── EducationSection.astro
├── SkillsAchievementsSection.astro
└── ContactSection.astro
```

Each component receives an already localized view. Components must not import raw profile data or make localization decisions.

## Error handling

Schema errors are developer-facing build errors; the site does not silently discard malformed records. Empty sections are valid product states and use localized empty-state UI, not error UI.

No public form or runtime editing interface is introduced, so there are no client-side submission or persistence errors in this phase.

## Testing

Unit tests must prove:

- An empty profile is valid.
- A complete bilingual fixture is valid.
- A missing locale is rejected.
- Invalid and reversed dates are rejected.
- Duplicate IDs are rejected.
- Invalid HTTPS and `mailto:` combinations are rejected.
- `getProfile` selects exactly one locale.
- Education and achievements are sorted without mutating source arrays.
- Empty sections remain empty in the localized view.

Existing Playwright and axe coverage must remain green for both locales and mobile/desktop layouts. After real profile content is approved and added, browser tests will add assertions for the resulting hero, education, skill, achievement, and contact output.

## Content interview

After the interface passes verification, collect content one topic per conversation turn:

1. Display name, professional headline, and summary.
2. Public links and contact methods.
3. Education.
4. Skill groups.
5. Achievements.

For each topic, present edited Chinese and drafted English together. Do not modify `profile.ts` until the user approves that topic's public scope and wording. Personal-interest content begins only after this profile phase is complete.

## Acceptance criteria

- The repository contains a valid empty structured profile with no real personal data.
- All provided records are schema-validated bilingual pairs.
- Homepage sections render profile data through localized selectors and preserve empty states.
- UI translations contain no personal facts.
- No new route, private-data mechanism, resume content, professional content, or interest content is added.
- Formatting, linting, unit tests, type checks, static build, Playwright, and axe checks pass.
