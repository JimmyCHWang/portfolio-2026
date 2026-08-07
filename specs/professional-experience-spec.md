# Professional Experience Interface Specification

## Status

Design approved. Written specification pending final user review before implementation planning.

## Goal

Add a typed, bilingual professional-experience interface to the personal profile and render the three approved employment records as a compact homepage timeline. Keep employment history separate from `/work/`, which remains dedicated to detailed professional project case studies.

## Scope

This phase includes:

- A bilingual `experience` section in the existing profile data model.
- Three approved public employment records.
- Validation, localization, reverse-chronological sorting, and tests.
- A static homepage professional-experience section.
- A localized navigation link to the new homepage section.
- Responsive and accessible presentation in the existing visual system.

This phase excludes:

- Professional project entries or `/work/[slug]/` pages.
- Links between employment records and project case studies.
- Employer logos, screenshots, cover images, or decorative illustrations.
- Location, employment type, team name, technology lists, or unconfirmed metrics.
- Changes to the LaTeX resume or generated PDFs.
- Runtime editing, locale fallback, or React hydration.

## Content boundary

Employment records answer four questions: where the user worked, their role, when they worked there, and the scope of their responsibilities. They do not contain project-level problem statements, implementation details, results, or confidential business information.

Detailed project narratives will be authored separately in the existing `work` Content Collection. This phase intentionally introduces no project IDs or cross-reference fields; those relationships should be added only when real project entries demonstrate a need.

## Privacy and localization

Only the three explicitly approved public records may be added. Do not infer office locations, employment types, internal organization names, proprietary project names, clients, technologies, or business metrics.

Chinese and English are independently authored content. Both locales are required for every record, and selectors return exactly one locale without fallback or mixed-language summaries. Established public company names may remain identical across locales where appropriate.

## Data model

Extend `ProfileSource` with an `experience` array:

```ts
interface ProfileSource {
  identity?: Bilingual<IdentityContent>;
  experience: ExperienceSource[];
  education: EducationSource[];
  skillGroups: SkillGroupSource[];
  achievements: AchievementSource[];
  links: PublicLinkSource[];
}
```

Each source record has shared dates and localized authored content:

```ts
interface ExperienceSource {
  id: string;
  startedAt: string;
  endedAt?: string;
  url?: string;
  zh: ExperienceContent;
  en: ExperienceContent;
}

interface ExperienceContent {
  organization: string;
  role: string;
  summary: string;
}
```

Field rules:

- `id` is a stable kebab-case identifier.
- `startedAt` and `endedAt` use valid `YYYY-MM` calendar months.
- Missing `endedAt` means the position is current.
- Optional `url` must be a public HTTPS employer URL.
- `organization`, `role`, and `summary` are trimmed, non-empty localized strings.
- Location and employment type are omitted because they have not been confirmed and are not required by the first presentation.

## Approved public records

The source order is reverse chronological and uses the following exact content.

### TikTok / ByteDance

```ts
{
  id: "tiktok-bytedance",
  startedAt: "2024-09",
  endedAt: "2026-06",
  zh: {
    organization: "TikTok / 字节跳动",
    role: "前端工程师",
    summary:
      "负责电商机构与直播创作者业务的前端研发，参与核心功能交付与产品迭代，并持续改善响应式产品体验与工程质量。",
  },
  en: {
    organization: "TikTok / ByteDance",
    role: "Frontend Engineer",
    summary:
      "Developed web applications for e-commerce agencies and livestream creators, delivering core product features while improving responsive user experiences and engineering quality.",
  },
}
```

### PCI Energy Solutions

```ts
{
  id: "pci-energy-solutions",
  startedAt: "2024-05",
  endedAt: "2024-09",
  zh: {
    organization: "PCI Energy Solutions",
    role: "数据分析师",
    summary:
      "负责德州与加州电力市场相关业务的数据整合与分析，为电网企业的数据处理和业务分析提供支持。",
  },
  en: {
    organization: "PCI Energy Solutions",
    role: "Data Analyst",
    summary:
      "Integrated and analyzed data for electricity-market projects in Texas and California, supporting data processing and business analysis for power-sector clients.",
  },
}
```

### KeyBridge Technologies

```ts
{
  id: "keybridge-technologies",
  startedAt: "2023-09",
  endedAt: "2024-05",
  zh: {
    organization: "KeyBridge Technologies",
    role: "全栈工程师",
    summary:
      "负责两款 Web 工具的全栈开发：在线教学平台中面向教师的表格式教案编辑器，以及基于网格与图块的地图编辑器，重点实现复杂编辑交互及端到端业务功能。",
  },
  en: {
    organization: "KeyBridge Technologies",
    role: "Full-stack Engineer",
    summary:
      "Worked on the full-stack development of two web-based tools: a spreadsheet-style lesson-plan editor for instructors on an online learning platform and a grid-based tile map editor, delivering complex editing interactions and end-to-end product functionality.",
  },
}
```

No employer URL is added in this phase because no URL has been explicitly approved.

## Validation

Extend the profile schema with a default-empty `experience` array so older and synthetic empty profiles remain valid.

Validation rules:

- Every record requires both `zh` and `en` content.
- All localized fields are trimmed and non-empty.
- IDs are kebab-case and unique within `experience`.
- Dates are real months in `YYYY-MM` form.
- `endedAt` cannot precede `startedAt`; equal boundary months across adjacent jobs are valid.
- Optional employer URLs use HTTPS.
- A missing locale or malformed record fails validation at build time rather than being omitted.

## Selectors

Extend `LocalizedProfile` with presentation-ready experience records:

```ts
interface LocalizedExperience {
  id: string;
  startedAt: string;
  endedAt?: string;
  url?: string;
  organization: string;
  role: string;
  summary: string;
}
```

`getProfile(locale)` returns `experience` in reverse chronological order. Current positions sort before completed positions; completed positions sort by `endedAt`, then `startedAt`, both descending. Sorting returns a new array and never mutates `profileSource`.

There is no locale fallback. The selector copies shared fields and selects only the requested `zh` or `en` content.

## Homepage integration

Insert the new section immediately after the hero and before featured professional projects. The resulting high-level order is:

1. Personal summary.
2. Professional experience.
3. Featured professional projects.
4. Featured personal interests.
5. Education.
6. Skills and achievements.
7. Contact and external links.

Create `ExperienceSection.astro` under `web/src/components/profile/`. `HomePage.astro` passes it an already localized experience array, section title, empty-state message, and localized present-date label.

Presentation requirements:

- The section uses `id="experience"` and an accessible section heading.
- Each entry displays organization, role, localized date range, and summary.
- A current record displays the existing localized “Present” label.
- An approved HTTPS employer URL, if added later, wraps only the organization name and opens in a new tab with `rel="noreferrer"`.
- Desktop uses a restrained vertical timeline aligned with existing cards and typography.
- Mobile uses a single-column list without a decorative line that reduces content width.
- Entries are static Astro markup with no client hydration.
- Empty `experience` remains a valid state and shows a localized neutral message.

Add localized UI labels for “Professional experience” and its empty state to the existing UI message dictionary. Add a localized navigation item that links to `/#experience` from Chinese pages and `/en/#experience` from English pages. The navigation item follows the homepage link conventions already used for Education.

## Accessibility and responsive behavior

- Use a semantic `<section>` containing an ordered list.
- Preserve heading hierarchy and visible keyboard focus for linked employer names.
- Do not encode chronology through color or layout alone; every record includes a text date range.
- Preserve 44px touch targets for navigation controls.
- The section must not introduce horizontal overflow at 375px, 768px, or desktop widths.
- No new motion is introduced.

## Error and empty states

Malformed experience data is a developer-facing schema/build error. The site must not silently discard a bad record or substitute content from another locale.

An empty experience array is not an error. The section renders the localized empty-state text so the structured interface remains usable before content is added or in synthetic fixtures.

## Testing

Schema tests must prove:

- An omitted `experience` input defaults to an empty array.
- A complete bilingual experience record is valid.
- A missing locale is rejected.
- Invalid and reversed dates are rejected.
- Duplicate experience IDs are rejected.
- Equal boundary months across different records are valid.
- A non-HTTPS employer URL is rejected.

Selector tests must prove:

- `getProfile("zh")` and `getProfile("en")` return only the requested authored content.
- Current and completed records are sorted correctly without mutating source order.
- The three approved records localize to their exact approved wording and display order.

Component tests must prove:

- A localized experience list renders organization, role, dates, and summary.
- An empty list renders the empty state.
- A current role uses the localized present label.
- Employer links follow the external-link security contract.

Existing Playwright tests must be updated to include the new section in the complete homepage information architecture. Both locale variants must render the approved records, the navigation anchor must reach the section, mobile and desktop pages must have no horizontal overflow, and axe must report no serious or critical violations.

## Files expected to change

```text
specs/professional-experience-plan.md
web/src/data/profile/schema.ts
web/src/data/profile/schema.test.ts
web/src/data/profile/profile.ts
web/src/data/profile/selectors.ts
web/src/data/profile/selectors.test.ts
web/src/lib/i18n.ts
web/src/components/profile/ExperienceSection.astro
web/src/components/profile/ProfileSections.test.ts
web/src/components/HomePage.astro
web/src/components/SiteControls.tsx
web/tests/e2e/site.spec.ts
```

The exact implementation steps belong in the implementation plan. Existing files should not be restructured beyond the focused changes required for this interface.

## Acceptance criteria

- The profile schema accepts, validates, and defaults the bilingual experience collection.
- The three approved records are the only employment content added.
- Selectors return localized records in the required order without mutation or fallback.
- The homepage shows a static responsive professional-experience timeline between the hero and featured work.
- Navigation exposes the new localized section anchor.
- Employment history remains separate from `/work/` project content.
- No private, inferred, project-level, resume, or deployment content is introduced.
- Formatting, linting, unit tests, type checking, static build, Playwright, and axe checks pass.
