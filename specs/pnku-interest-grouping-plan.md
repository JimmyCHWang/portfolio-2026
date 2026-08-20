# PnKU Interest Grouping Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add type-safe Mahjong and Puzzle Hunt groups to the interest list pages and publish a bilingual PnKU case study with credited, optimized screenshots.

**Architecture:** Extend only the interest content schema with a required category enum, group published interest entries through a pure helper, and render the groups through an Astro-only component injected into the existing list-page shell. Keep the homepage and work collection flat. Add the PnKU entry through the existing bilingual MDX and generic detail-page pipeline.

**Tech Stack:** Astro 7, MDX, TypeScript 6, Zod through `astro/zod`, Tailwind CSS 4, Vitest 4, Playwright 1.62, axe, `cwebp`.

**Spec:** `specs/pnku-interest-grouping-spec.md`

## Global Constraints

- Chinese routes remain at the root and English routes remain under `/en/`.
- Interest categories are exactly `mahjong` and `puzzle-hunt`, rendered in that order.
- Grouping appears only on `/interests/` and `/en/interests/`; the homepage remains a flat featured grid.
- PnKU is `featured: false`, so it must not appear on either homepage.
- Do not add routes, dependencies, React hydration, animation, CI, GitHub Actions, deployment, or push operations.
- Do not access, test, automate, or analyze current competition sites, their source, requests, APIs, Source Maps, or non-public files.
- Do not publish puzzle answers, private tickets, user data, admin information, or unconfirmed incident details.
- **Explicit exception (user direction):** This exact user-supplied full-frame `pnku3-interactive-puzzle.webp` is approved for publication unchanged even though its submission field shows a value; puzzle attribution remains esc and the homepage artwork credit remains Winfrid. This exception does not change the general rule against publishing puzzle answers or private material for all other content.
- Attribute the homepage artwork to Winfrid and the pictured puzzle to esc; do not attribute the pictured puzzle to Jimmy Wang.
- Convert screenshots with `cwebp -q 84 -m 6 -metadata none`; commit only WebP outputs, never the supplied PNG files.
- Use strict RED → GREEN TDD for schema, grouping, content, assets, and browser-visible behavior.
- Use Node 26 and pnpm 11 as pinned by the repository.
- Before any commit, stage only the files listed in that task and run `git diff --cached --check`.
- Do not terminate a process already using port 4321; Playwright is configured with `reuseExistingServer: false`, so inspect the port and choose a safe path if it is occupied.

---

## File Map

### Create

- `web/src/lib/interests.ts` — stable category order and pure grouping helper.
- `web/src/lib/interests.test.ts` — grouping order, empty-category removal, and immutability tests.
- `web/src/components/InterestGroups.astro` — list-only semantic category sections.
- `web/src/components/InterestGroups.test.ts` — localized headings and all-empty presentation.
- `web/src/content/interests/pnku-website.zh.mdx` — Chinese PnKU case study.
- `web/src/content/interests/pnku-website.en.mdx` — English PnKU case study.
- `web/public/assets/interests/pnku/pnku3-home.webp` — optimized activity-home screenshot.
- `web/public/assets/interests/pnku/pnku3-interactive-puzzle.webp` — optimized puzzle-page screenshot.

### Modify

- `web/src/content/schema.ts` — required `InterestCategory` enum for interest entries only.
- `web/src/content/schema.test.ts` — legal, missing, and invalid category tests.
- `web/src/content/interests.test.ts` — existing Mahjong classifications and PnKU bilingual contract.
- `web/src/content/assets.test.ts` — exact PnKU WebP filenames and dimensions.
- `web/src/content/interests/scoremj.zh.mdx` — add `category: mahjong`.
- `web/src/content/interests/scoremj.en.mdx` — add `category: mahjong`.
- `web/src/content/interests/mcr-helper.zh.mdx` — add `category: mahjong`.
- `web/src/content/interests/mcr-helper.en.mdx` — add `category: mahjong`.
- `web/src/lib/i18n.ts` — localized category headings.
- `web/src/lib/i18n.test.ts` — exact category labels.
- `web/src/components/ProjectListPage.astro` — named content slot with the current flat grid as its default.
- `web/src/pages/interests/index.astro` — inject grouped interest content.
- `web/src/pages/en/interests/index.astro` — inject grouped interest content.
- `web/tests/e2e/site.spec.ts` — category, PnKU route, image, SEO, responsive, and axe acceptance tests.

No global CSS change is expected: the existing `.prose-content figure`, image, figcaption, and `.interest-gallery` rules already provide the required responsive presentation.

---

### Task 1: Add the category contract and grouped interest list

**Files:**

- Create: `web/src/lib/interests.ts`
- Create: `web/src/lib/interests.test.ts`
- Create: `web/src/components/InterestGroups.astro`
- Create: `web/src/components/InterestGroups.test.ts`
- Modify: `web/src/content/schema.ts`
- Modify: `web/src/content/schema.test.ts`
- Modify: `web/src/content/interests.test.ts`
- Modify: `web/src/content/interests/scoremj.zh.mdx`
- Modify: `web/src/content/interests/scoremj.en.mdx`
- Modify: `web/src/content/interests/mcr-helper.zh.mdx`
- Modify: `web/src/content/interests/mcr-helper.en.mdx`
- Modify: `web/src/lib/i18n.ts`
- Modify: `web/src/lib/i18n.test.ts`
- Modify: `web/src/components/ProjectListPage.astro`
- Modify: `web/src/pages/interests/index.astro`
- Modify: `web/src/pages/en/interests/index.astro`
- Test: `web/tests/e2e/site.spec.ts`

**Interfaces:**

- Produces: `InterestCategory = "mahjong" | "puzzle-hunt"`.
- Produces: `interestCategoryOrder: readonly InterestCategory[]`.
- Produces: `groupInterestsByCategory(entries): InterestGroup[]`, which never mutates `entries`.
- Produces: a `content` named slot on `ProjectListPage.astro`; without that slot, work-list rendering remains unchanged.
- Consumes later: every interest MDX file must provide `category`.

- [ ] **Step 1: Write failing schema and classification tests**

Update the schema fixture so valid interest parses explicitly include a category, then add missing and invalid cases:

```ts
const interestEntry = {
  ...baseEntry,
  category: "mahjong",
};

it("requires a supported interest category", () => {
  expect(interestSchema.parse(interestEntry).category).toBe("mahjong");
  expect(
    interestSchema.parse({ ...interestEntry, category: "puzzle-hunt" })
      .category,
  ).toBe("puzzle-hunt");
  expect(() => interestSchema.parse(baseEntry)).toThrow();
  expect(() =>
    interestSchema.parse({ ...interestEntry, category: "games" }),
  ).toThrow();
});
```

In both existing `ScoreMJ` and `MCR Helper` metadata assertions, add:

```ts
category: "mahjong",
```

- [ ] **Step 2: Write the failing pure-grouping tests**

Create `web/src/lib/interests.test.ts` with small structural fixtures cast only at the test boundary:

```ts
import type { CollectionEntry } from "astro:content";
import { describe, expect, it } from "vitest";

import { groupInterestsByCategory, interestCategoryOrder } from "./interests";

const entry = (slug: string, category: "mahjong" | "puzzle-hunt") =>
  ({ data: { slug, category } }) as CollectionEntry<"interests">;

describe("interest grouping", () => {
  it("uses the stable category order and omits empty groups", () => {
    const source = [
      entry("pnku-website", "puzzle-hunt"),
      entry("mcr-helper", "mahjong"),
      entry("scoremj", "mahjong"),
    ];

    expect(interestCategoryOrder).toEqual(["mahjong", "puzzle-hunt"]);
    expect(
      groupInterestsByCategory(source).map(({ category, entries }) => ({
        category,
        slugs: entries.map(({ data }) => data.slug),
      })),
    ).toEqual([
      { category: "mahjong", slugs: ["mcr-helper", "scoremj"] },
      { category: "puzzle-hunt", slugs: ["pnku-website"] },
    ]);
  });

  it("does not mutate the source array", () => {
    const source = [
      entry("pnku-website", "puzzle-hunt"),
      entry("scoremj", "mahjong"),
    ];
    const snapshot = [...source];

    groupInterestsByCategory(source);

    expect(source).toEqual(snapshot);
  });

  it("returns no groups for no entries", () => {
    expect(groupInterestsByCategory([])).toEqual([]);
  });
});
```

- [ ] **Step 3: Add the failing rendered-component tests**

Create `web/src/components/InterestGroups.test.ts` to cover the rendered component and its all-empty state:

```ts
import type { CollectionEntry } from "astro:content";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";

import InterestGroups from "./InterestGroups.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const entry = (slug: string, category: "mahjong" | "puzzle-hunt") =>
  ({
    data: {
      slug,
      category,
      title: slug,
      summary: `${slug} summary`,
      tags: [],
    },
  }) as CollectionEntry<"interests">;

describe("interest groups", () => {
  it("renders localized non-empty categories in stable order", async () => {
    const html = await container.renderToString(InterestGroups, {
      props: {
        locale: "zh",
        entries: [
          entry("pnku-website", "puzzle-hunt"),
          entry("scoremj", "mahjong"),
        ],
        emptyMessage: "No interests",
      },
    });

    expect(html.indexOf(">麻将<")).toBeLessThan(html.indexOf(">Puzzle Hunt<"));
    expect(html).toContain('id="interest-category-mahjong"');
    expect(html).toContain('id="interest-category-puzzle-hunt"');
    expect(html).toContain("scoremj");
    expect(html).toContain("pnku-website");
  });

  it("renders the existing empty state when all entries are absent", async () => {
    const html = await container.renderToString(InterestGroups, {
      props: {
        locale: "en",
        entries: [],
        emptyMessage: "No interests",
      },
    });

    expect(html).toContain("No interests");
    expect(html).toContain('class="empty-state"');
    expect(html).not.toContain("interest-category-");
  });
});
```

- [ ] **Step 4: Add a failing browser test for list-only grouping**

Add a failing browser test for the real list page.

Add this test to `web/tests/e2e/site.spec.ts` before changing the pages:

```ts
test("groups interest projects only on the interest list", async ({ page }) => {
  await page.goto("/interests/");
  await expect(page.locator("main > section section > h2")).toHaveText([
    "麻将",
  ]);
  await expect(
    page.locator("#interest-category-mahjong").getByRole("article"),
  ).toHaveCount(2);
  await expect(page.locator("#interest-category-puzzle-hunt")).toHaveCount(0);

  await page.goto("/en/interests/");
  await expect(page.locator("main > section section > h2")).toHaveText([
    "Mahjong",
  ]);

  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "麻将", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { level: 2, name: "Puzzle Hunt", exact: true }),
  ).toHaveCount(0);
});
```

For the initial RED assertion, the future empty Puzzle Hunt group is expected not to render. The test should initially fail because no category headings exist.

- [ ] **Step 5: Run the tests and observe RED**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/interests.test.ts src/lib/interests.test.ts src/components/InterestGroups.test.ts
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "groups interest projects only"
```

Expected:

- Vitest fails because `category` and `groupInterestsByCategory` do not exist.
- Playwright fails because the interest list has no Mahjong/Puzzle Hunt `<h2>` grouping.

- [ ] **Step 6: Implement the schema and classify existing content**

In `web/src/content/schema.ts`:

```ts
export const interestCategorySchema = z.enum(["mahjong", "puzzle-hunt"]);

export const interestSchema = projectSchema.extend({
  category: interestCategorySchema,
});

export type InterestCategory = z.infer<typeof interestCategorySchema>;
```

Add this frontmatter field to all four existing Mahjong files, immediately after `startedAt`:

```yaml
category: mahjong
```

- [ ] **Step 7: Implement the pure grouping helper**

Create `web/src/lib/interests.ts`:

```ts
import type { CollectionEntry } from "astro:content";

import type { InterestCategory } from "@/content/schema";

export const interestCategoryOrder = [
  "mahjong",
  "puzzle-hunt",
] as const satisfies readonly InterestCategory[];

export interface InterestGroup {
  category: InterestCategory;
  entries: CollectionEntry<"interests">[];
}

export function groupInterestsByCategory(
  entries: readonly CollectionEntry<"interests">[],
): InterestGroup[] {
  return interestCategoryOrder
    .map((category) => ({
      category,
      entries: entries.filter((entry) => entry.data.category === category),
    }))
    .filter((group) => group.entries.length > 0);
}
```

- [ ] **Step 8: Add localized category labels and tests**

Add under `pages` in both locales in `web/src/lib/i18n.ts`:

```ts
interestCategories: {
  mahjong: "麻将",
  "puzzle-hunt": "Puzzle Hunt",
},
```

and:

```ts
interestCategories: {
  mahjong: "Mahjong",
  "puzzle-hunt": "Puzzle Hunt",
},
```

In `web/src/lib/i18n.test.ts`, assert the exact maps:

```ts
expect(getMessages("zh").pages.interestCategories).toEqual({
  mahjong: "麻将",
  "puzzle-hunt": "Puzzle Hunt",
});
expect(getMessages("en").pages.interestCategories).toEqual({
  mahjong: "Mahjong",
  "puzzle-hunt": "Puzzle Hunt",
});
```

- [ ] **Step 9: Implement the Astro-only grouped list**

Create `web/src/components/InterestGroups.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";

import { getMessages, type Locale } from "@/lib/i18n";
import { groupInterestsByCategory } from "@/lib/interests";
import ProjectGrid from "./ProjectGrid.astro";

interface Props {
  locale: Locale;
  entries: CollectionEntry<"interests">[];
  emptyMessage: string;
}

const { locale, entries, emptyMessage } = Astro.props;
const messages = getMessages(locale);
const groups = groupInterestsByCategory(entries);
---

{
  groups.length === 0 ? (
    <div class="empty-state">{emptyMessage}</div>
  ) : (
    <div class="space-y-12">
      {groups.map(({ category, entries: categoryEntries }) => {
        const headingId = `interest-category-${category}`;
        return (
          <section aria-labelledby={headingId}>
            <h2 id={headingId} class="mb-5 text-2xl font-semibold tracking-tight">
              {messages.pages.interestCategories[category]}
            </h2>
            <ProjectGrid
              locale={locale}
              collection="interests"
              entries={categoryEntries}
              emptyMessage={emptyMessage}
            />
          </section>
        );
      })}
    </div>
  )
}
```

In `ProjectListPage.astro`, preserve the current grid as fallback and expose one named slot:

```astro
const hasContentSlot = Astro.slots.has("content");
```

Replace only the current `<ProjectGrid />` call with:

```astro
{
  hasContentSlot ? (
    <slot name="content" />
  ) : (
    <ProjectGrid
      locale={locale}
      collection={collection}
      entries={entries}
      emptyMessage={emptyMessage}
    />
  )
}
```

In both localized interest index pages, import `InterestGroups` and add it inside `ProjectListPage`:

```astro
<InterestGroups
  slot="content"
  locale={locale}
  entries={entries}
  emptyMessage={messages.empty.interests}
/>
```

Do not change either work index page or `HomePage.astro`.

- [ ] **Step 10: Run GREEN verification for Task 1**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/interests.test.ts src/lib/interests.test.ts src/lib/i18n.test.ts src/components/InterestGroups.test.ts
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "groups interest projects only"
```

Expected: all targeted tests pass; the build still emits 17 pages because PnKU content has not been added.

- [ ] **Step 11: Commit Task 1**

Format, rerun the focused unit test, then stage only the Task 1 files and commit:

```bash
pnpm --dir web exec prettier --write src/content/schema.ts src/content/schema.test.ts src/content/interests.test.ts src/content/interests/scoremj.zh.mdx src/content/interests/scoremj.en.mdx src/content/interests/mcr-helper.zh.mdx src/content/interests/mcr-helper.en.mdx src/lib/interests.ts src/lib/interests.test.ts src/lib/i18n.ts src/lib/i18n.test.ts src/components/InterestGroups.astro src/components/InterestGroups.test.ts src/components/ProjectListPage.astro src/pages/interests/index.astro src/pages/en/interests/index.astro tests/e2e/site.spec.ts
pnpm --dir web test src/content/schema.test.ts src/content/interests.test.ts src/lib/interests.test.ts src/lib/i18n.test.ts src/components/InterestGroups.test.ts
git add -- web/src/content/schema.ts web/src/content/schema.test.ts web/src/content/interests.test.ts web/src/content/interests/scoremj.zh.mdx web/src/content/interests/scoremj.en.mdx web/src/content/interests/mcr-helper.zh.mdx web/src/content/interests/mcr-helper.en.mdx web/src/lib/interests.ts web/src/lib/interests.test.ts web/src/lib/i18n.ts web/src/lib/i18n.test.ts web/src/components/InterestGroups.astro web/src/components/InterestGroups.test.ts web/src/components/ProjectListPage.astro web/src/pages/interests/index.astro web/src/pages/en/interests/index.astro web/tests/e2e/site.spec.ts
git diff --cached --check
git commit -m "Group interest projects by category"
```

---

### Task 2: Optimize and validate the PnKU screenshots

**Files:**

- Create: `web/public/assets/interests/pnku/pnku3-home.webp`
- Create: `web/public/assets/interests/pnku/pnku3-interactive-puzzle.webp`
- Modify: `web/src/content/assets.test.ts`

**Interfaces:**

- Consumes: two user-provided PNG attachments resolved by the executor as `PNKU_HOME_SOURCE` and `PNKU_PUZZLE_SOURCE`; these source paths are local-only and must never be written into the repository.
- Produces: two metadata-free lossy WebP assets with dimensions `2400 × 1428` and `1634 × 1368`.
- Consumed by Task 3: exact public URLs under `/assets/interests/pnku/`.

- [ ] **Step 1: Add the failing asset contract**

Extend `interestAssetDirectories` in `web/src/content/assets.test.ts`:

```ts
pnku: {
  "pnku3-home.webp": [2400, 1428],
  "pnku3-interactive-puzzle.webp": [1634, 1368],
},
```

Rename the describe label from `Mahjong interest assets` to `Interest project assets`, and update the test name so it no longer claims there are exactly four total screenshots. Keep the existing checks that reject PNG/JPEG files and verify every expected filename, non-empty payload, RIFF/WEBP signature, lossy VP8 decoding, and dimensions.

- [ ] **Step 2: Run the asset test and observe RED**

Run:

```bash
pnpm --dir web test src/content/assets.test.ts
```

Expected: FAIL because `public/assets/interests/pnku/` and its two WebP files do not exist.

- [ ] **Step 3: Resolve and validate the two attachment inputs**

Set the shell variables from the active task's attachment metadata without saving them to a file:

```bash
test -f "$PNKU_HOME_SOURCE"
test -f "$PNKU_PUZZLE_SOURCE"
sips -g pixelWidth -g pixelHeight "$PNKU_HOME_SOURCE" "$PNKU_PUZZLE_SOURCE"
```

Expected dimensions, in order:

- Homepage: `2400 × 1428`
- Interactive puzzle: `1634 × 1368`

Stop if the resolved attachments do not match these dimensions.

- [ ] **Step 4: Convert with the approved settings**

Run:

```bash
mkdir -p web/public/assets/interests/pnku
cwebp -q 84 -m 6 -metadata none "$PNKU_HOME_SOURCE" -o web/public/assets/interests/pnku/pnku3-home.webp
cwebp -q 84 -m 6 -metadata none "$PNKU_PUZZLE_SOURCE" -o web/public/assets/interests/pnku/pnku3-interactive-puzzle.webp
```

Do not copy the source PNG files into the repository.

- [ ] **Step 5: Run GREEN asset verification**

Run:

```bash
pnpm --dir web test src/content/assets.test.ts
sips -g pixelWidth -g pixelHeight web/public/assets/interests/pnku/*.webp
find web/public/assets/interests/pnku -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) -print
```

Expected: the test passes, dimensions match the contract, and `find` prints nothing.

- [ ] **Step 6: Commit Task 2**

Format the asset test, rerun it, stage only the asset contract and two WebP files, then commit:

```bash
pnpm --dir web exec prettier --write src/content/assets.test.ts
pnpm --dir web test src/content/assets.test.ts
git add -- web/src/content/assets.test.ts web/public/assets/interests/pnku/pnku3-home.webp web/public/assets/interests/pnku/pnku3-interactive-puzzle.webp
git diff --cached --check
git commit -m "Optimize PnKU portfolio assets"
```

---

### Task 3: Publish the bilingual PnKU case study

**Files:**

- Create: `web/src/content/interests/pnku-website.zh.mdx`
- Create: `web/src/content/interests/pnku-website.en.mdx`
- Modify: `web/src/content/interests.test.ts`
- Modify: `web/tests/e2e/site.spec.ts`

**Interfaces:**

- Consumes: the required `category` schema from Task 1.
- Consumes: `/assets/interests/pnku/pnku3-home.webp` at `2400 × 1428`.
- Consumes: `/assets/interests/pnku/pnku3-interactive-puzzle.webp` at `1634 × 1368`.
- Produces: `/interests/pnku-website/` and `/en/interests/pnku-website/` through the existing generic static routes.
- Produces: the first non-empty `puzzle-hunt` group on both interest list pages.

- [ ] **Step 1: Write the failing bilingual content test**

Add a `PnKU content` describe block to `web/src/content/interests.test.ts`. Parse `pnku-website.zh.mdx` and `.en.mdx` through the existing `readEntry` helper and assert:

```ts
expect(zh.data).toMatchObject({
  locale: "zh",
  translationKey: "pnku-website",
  slug: "pnku-website",
  title: "Puzzle and Key Universe（PnKU）网站",
  summary:
    "面向 Puzzle Hunt 活动的开源平台；作为核心贡献者之一，参与平台功能、活动定制开发与线上运维。",
  startedAt: new Date("2023-06"),
  category: "puzzle-hunt",
  tags: [
    "React",
    "TypeScript",
    "Python",
    "Ant Design",
    "Puzzle Hunt",
    "Operations",
  ],
  featured: false,
  draft: false,
  links: [
    {
      label: "GitHub",
      url: "https://github.com/PKUPC/pnku-website",
    },
    {
      label: "P&KU3（上）静态站",
      url: "https://pnku3a.pkupuzzle.art/home",
    },
  ],
});
```

Assert the English title, summary, labels, and the same date/category/tags:

```ts
expect(en.data).toMatchObject({
  locale: "en",
  translationKey: "pnku-website",
  slug: "pnku-website",
  title: "Puzzle and Key Universe (PnKU) Website",
  summary:
    "An open-source platform for Puzzle Hunt events; contributed as a core collaborator across platform features, event-specific development, and production operations.",
  startedAt: new Date("2023-06"),
  category: "puzzle-hunt",
  tags: zh.data.tags,
  featured: false,
  draft: false,
  links: [
    {
      label: "GitHub",
      url: "https://github.com/PKUPC/pnku-website",
    },
    {
      label: "P&KU3 Part I archive",
      url: "https://pnku3a.pkupuzzle.art/home",
    },
  ],
});
```

Also assert strict content boundaries:

```ts
expect(zh.content).toContain("核心贡献者之一");
expect(zh.content).toContain("站内信、工单和提示系统");
expect(zh.content).toContain("Python `adhoc`");
expect(zh.content).toContain("700+");
expect(zh.content).toContain("约 2,000 名用户");
expect(zh.content).toContain("三人运维团队");
expect(zh.content).toContain("至少 10 分钟");
expect(en.content).toContain("core contributor");
expect(en.content).toContain("in-site messaging, support tickets, and hints");
expect(en.content).toContain("approximately 2,000 users");

for (const entry of [zh, en]) {
  expect(entry.content).toContain("/assets/interests/pnku/pnku3-home.webp");
  expect(entry.content).toContain(
    "/assets/interests/pnku/pnku3-interactive-puzzle.webp",
  );
  expect(entry.content).not.toMatch(/\.(?:png|jpe?g)/i);
  expect(entry.content).toContain("Winfrid");
  expect(entry.content).toContain("esc");
  expect(entry.data).not.toHaveProperty("coverImage");
}
```

- [ ] **Step 2: Add failing browser acceptance tests**

Add the two PnKU routes to `publicRoutes` so axe covers both locales:

```ts
"/interests/pnku-website/",
"/en/interests/pnku-website/",
```

Update the Task 1 grouping test so the two localized heading arrays become `["麻将", "Puzzle Hunt"]` and `["Mahjong", "Puzzle Hunt"]`, then assert `#interest-category-puzzle-hunt` contains exactly one article whose heading is the localized PnKU title.

Add the two PnKU routes to `publicRoutes`, then add this complete acceptance test:

```ts
test("publishes the bilingual PnKU case study", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Puzzle and Key Universe（PnKU）网站",
    }),
  ).toHaveCount(0);

  await page.goto("/interests/");
  const puzzleHuntSection = page.locator("#interest-category-puzzle-hunt");
  const listCard = puzzleHuntSection.getByRole("article").filter({
    has: page.getByRole("heading", {
      name: "Puzzle and Key Universe（PnKU）网站",
    }),
  });
  await expect(listCard).toBeVisible();
  await expect(
    listCard.getByRole("link", { name: "查看详情" }),
  ).toHaveAttribute("href", "/interests/pnku-website/");

  await page.goto("/interests/pnku-website/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Puzzle and Key Universe（PnKU）网站",
    }),
  ).toBeVisible();
  await expect(page.getByText("核心贡献者之一")).toBeVisible();
  await expect(page.getByText("700+ 支有效参赛队伍")).toBeVisible();
  await expect(page.getByText("约 2,000 名用户")).toBeVisible();
  await expect(page.getByText("三人运维团队")).toBeVisible();
  await expect(page.getByText("一次服务恢复由我直接执行")).toBeVisible();

  const homeImage = page.locator(
    'img[src="/assets/interests/pnku/pnku3-home.webp"]',
  );
  await expect(homeImage).toHaveAttribute("width", "2400");
  await expect(homeImage).toHaveAttribute("height", "1428");
  await expect(homeImage).toHaveAttribute("loading", "lazy");
  await expect(homeImage).toHaveAttribute("alt", "P&KU3（上）活动主页界面");
  await expect(homeImage.locator("..")).toHaveAttribute(
    "href",
    "/assets/interests/pnku/pnku3-home.webp",
  );
  await expect(homeImage.locator("..")).toHaveAttribute("target", "_blank");
  await expect(homeImage.locator("..")).toHaveAttribute("rel", "noreferrer");
  await expect(page.getByText("主题插画著作权：Winfrid")).toBeVisible();

  const puzzleImage = page.locator(
    'img[src="/assets/interests/pnku/pnku3-interactive-puzzle.webp"]',
  );
  await expect(puzzleImage).toHaveAttribute("width", "1634");
  await expect(puzzleImage).toHaveAttribute("height", "1368");
  await expect(puzzleImage).toHaveAttribute("alt", "P&KU3（上）交互题页面界面");
  await expect(page.getByText("题目作者：esc")).toBeVisible();

  const githubLink = page.getByRole("link", { name: "GitHub" });
  await expect(githubLink).toHaveAttribute(
    "href",
    "https://github.com/PKUPC/pnku-website",
  );
  await expect(githubLink).toHaveAttribute("target", "_blank");
  await expect(githubLink).toHaveAttribute("rel", "noreferrer");
  const archiveLink = page.getByRole("link", {
    name: "P&KU3（上）静态站",
  });
  await expect(archiveLink).toHaveAttribute(
    "href",
    "https://pnku3a.pkupuzzle.art/home",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/interests/pnku-website/",
  );

  if ((page.viewportSize()?.width ?? 1024) < 1024) {
    await page.getByRole("button", { name: "打开导航" }).click();
  }
  const languageLink = page
    .getByRole("link", { name: "Switch to English" })
    .first();
  await expect(languageLink).toHaveAttribute(
    "href",
    "/en/interests/pnku-website/",
  );
  await languageLink.click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Puzzle and Key Universe (PnKU) Website",
    }),
  ).toBeVisible();
  await expect(page.getByText("more than 700 active teams")).toBeVisible();
  await expect(page.getByText("approximately 2,000 users")).toBeVisible();
  await expect(
    page.getByText("directly executed the recovery procedure"),
  ).toBeVisible();
  await expect(
    page.locator('img[src="/assets/interests/pnku/pnku3-home.webp"]'),
  ).toHaveAttribute("alt", "P&KU3 Part I event homepage");
  await expect(page.getByText("key artwork © Winfrid")).toBeVisible();
  await expect(page.getByText("puzzle author: esc")).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/en/interests/pnku-website/",
  );

  await page.goto("/en/");
  await expect(
    page.getByRole("heading", {
      name: "Puzzle and Key Universe (PnKU) Website",
    }),
  ).toHaveCount(0);
});

test("PnKU gallery has no mobile overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/interests/pnku-website/");

  const hasOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasOverflow).toBe(false);
});
```

- [ ] **Step 3: Run tests and observe RED**

Run:

```bash
pnpm --dir web test src/content/interests.test.ts
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "PnKU|groups interest projects only"
```

Expected: content test fails with missing files; browser tests fail because the two routes and Puzzle Hunt card do not exist.

- [ ] **Step 4: Create the Chinese MDX entry**

Create `web/src/content/interests/pnku-website.zh.mdx` with the exact approved frontmatter and these sections:

```mdx
---
locale: zh
translationKey: pnku-website
slug: pnku-website
title: Puzzle and Key Universe（PnKU）网站
summary: 面向 Puzzle Hunt 活动的开源平台；作为核心贡献者之一，参与平台功能、活动定制开发与线上运维。
startedAt: "2023-06"
category: puzzle-hunt
tags:
  - React
  - TypeScript
  - Python
  - Ant Design
  - Puzzle Hunt
  - Operations
featured: false
draft: false
links:
  - label: GitHub
    url: https://github.com/PKUPC/pnku-website
  - label: P&KU3（上）静态站
    url: https://pnku3a.pkupuzzle.art/home
---

## 项目概述

PnKU Website 是一个用于举办 Puzzle Hunt 的开源活动平台。我从 2023 年 6 月开始参与，是核心贡献者之一，但并非项目的主要负责人。项目采用活动驱动的维护方式：平时保持维护，在筹备新活动时根据需求集中开发。

这套平台先后支撑了 PnKU2、PnKU3（上）和 PnKU3（中）三场活动。平台和各场活动均由多名成员协作完成。

<figure>
  <a
    href="/assets/interests/pnku/pnku3-home.webp"
    target="_blank"
    rel="noreferrer"
    aria-label="查看 P&KU3（上）活动主页原图"
  >
    <img
      src="/assets/interests/pnku/pnku3-home.webp"
      alt="P&KU3（上）活动主页界面"
      loading="lazy"
      decoding="async"
      width="2400"
      height="1428"
    />
  </a>
  <figcaption>P&KU3（上）活动主页；主题插画著作权：Winfrid</figcaption>
</figure>

## 平台架构

公开仓库中的前端以 React、TypeScript、Vite 和 Ant Design 为主，并使用 Tailwind CSS、React Router 与 SWR。Python 后端包含 Sanic、Flask、Pydantic 和 SQLAlchemy，数据存储使用 MariaDB / MySQL；部署体系使用 Docker 与 Nginx。

服务端以状态机组织活动逻辑：数据库主要保存操作记录，当前状态通过计算产生并驻留内存。这是项目的整体架构，不属于我个人独立设计的成果。

## 平台功能贡献

我的日常贡献以前端为主，包括站内信、工单和提示系统等通用页面与交互功能。

针对具体活动，我也参与部分复杂交互题的实现：除前端页面外，还会编写对应的 Python `adhoc` 状态转换逻辑。下面的截图用于展示平台支持的活动定制界面；该题的创作与作者署名独立于我的项目贡献。

<figure>
  <a
    href="/assets/interests/pnku/pnku3-interactive-puzzle.webp"
    target="_blank"
    rel="noreferrer"
    aria-label="查看 P&KU3（上）交互题页面原图"
  >
    <img
      src="/assets/interests/pnku/pnku3-interactive-puzzle.webp"
      alt="P&KU3（上）交互题页面界面"
      loading="lazy"
      decoding="async"
      width="1634"
      height="1368"
    />
  </a>
  <figcaption>P&KU3（上）交互题页面示例；题目作者：esc</figcaption>
</figure>

## 活动规模与运维

最近一场活动约有 700+ 支有效参赛队伍和约 2,000 名用户。我同时参与活动期间的网站运维，作为三人运维团队成员进行问题定位、恢复操作和全流程监控。

活动期间发生过两次持续至少 10 分钟的服务中断，以及若干短时波动和在线更新。其中一次服务恢复由我直接执行。这些经历让我参与了真实活动规模下从发现问题到恢复服务的完整过程；这里不公开未经确认的事故根因、精确恢复时长或可用率指标。

## 当前状态

项目目前处于维护状态。新的开发工作主要随着后续活动筹备，根据具体活动需求集中开展。
```

- [ ] **Step 5: Create the English MDX entry**

Create `web/src/content/interests/pnku-website.en.mdx` with matching structure and this approved copy:

```mdx
---
locale: en
translationKey: pnku-website
slug: pnku-website
title: Puzzle and Key Universe (PnKU) Website
summary: An open-source platform for Puzzle Hunt events; contributed as a core collaborator across platform features, event-specific development, and production operations.
startedAt: "2023-06"
category: puzzle-hunt
tags:
  - React
  - TypeScript
  - Python
  - Ant Design
  - Puzzle Hunt
  - Operations
featured: false
draft: false
links:
  - label: GitHub
    url: https://github.com/PKUPC/pnku-website
  - label: P&KU3 Part I archive
    url: https://pnku3a.pkupuzzle.art/home
---

## Project overview

PnKU Website is an open-source platform for running Puzzle Hunt events. I joined in June 2023 as a core contributor, but I am not the project's primary lead. Development is event-driven: the platform remains in maintenance between events, with focused development as each new event is prepared.

The platform has supported PnKU2, PnKU3 Part I, and PnKU3 Part II. Both the platform and each event are collaborative efforts involving multiple contributors.

<figure>
  <a
    href="/assets/interests/pnku/pnku3-home.webp"
    target="_blank"
    rel="noreferrer"
    aria-label="Open the full P&KU3 Part I homepage screenshot"
  >
    <img
      src="/assets/interests/pnku/pnku3-home.webp"
      alt="P&KU3 Part I event homepage"
      loading="lazy"
      decoding="async"
      width="2400"
      height="1428"
    />
  </a>
  <figcaption>P&KU3 Part I homepage; key artwork © Winfrid</figcaption>
</figure>

## Platform architecture

The public repository uses React, TypeScript, Vite, and Ant Design on the frontend, alongside Tailwind CSS, React Router, and SWR. Its Python backend includes Sanic, Flask, Pydantic, and SQLAlchemy, with MariaDB / MySQL for storage and Docker plus Nginx for deployment.

The server models event behavior as a state machine: the database primarily stores operations, while current state is computed and retained in memory. This is the project's shared architecture, not a system I claim to have designed independently.

## Platform contributions

My regular work has focused on frontend development, including in-site messaging, support tickets, and hints.

For individual events, I have also implemented selected puzzles with complex interactions. That work included both their frontend experiences and the corresponding Python `adhoc` state-transition logic. The screenshot below demonstrates the type of event-specific interface supported by the platform; authorship of the pictured puzzle is separate from my platform contributions.

<figure>
  <a
    href="/assets/interests/pnku/pnku3-interactive-puzzle.webp"
    target="_blank"
    rel="noreferrer"
    aria-label="Open the full P&KU3 Part I interactive-puzzle screenshot"
  >
    <img
      src="/assets/interests/pnku/pnku3-interactive-puzzle.webp"
      alt="Interactive puzzle page from P&KU3 Part I"
      loading="lazy"
      decoding="async"
      width="1634"
      height="1368"
    />
  </a>
  <figcaption>
    Interactive puzzle page from P&KU3 Part I; puzzle author: esc
  </figcaption>
</figure>

## Event scale and operations

The latest event served more than 700 active teams and approximately 2,000 users. I also supported production operations as one member of a three-person operations team, helping diagnose incidents, execute recovery, and monitor the service through restoration.

The event experienced two service interruptions lasting at least 10 minutes, along with several shorter fluctuations and live updates. I directly executed the recovery procedure for one of the two longer interruptions. This gave me hands-on experience with the full path from incident detection to service restoration at real event scale; unconfirmed root causes, exact recovery times, and availability metrics are intentionally omitted.

## Current status

The project is currently maintained between events. New development is concentrated around future event preparation and the requirements of each event.
```

- [ ] **Step 6: Run GREEN content, build, and browser tests**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/interests.test.ts src/content/assets.test.ts src/lib/interests.test.ts src/lib/i18n.test.ts src/components/InterestGroups.test.ts
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "PnKU|groups interest projects only"
```

Expected:

- All targeted tests pass.
- Astro generates 19 static pages.
- Both locales show Mahjong followed by Puzzle Hunt on the list.
- PnKU is absent from both homepages.
- Both PnKU details pass axe and 375px overflow coverage.

- [ ] **Step 7: Commit Task 3**

Format the case-study files and tests, rerun the content test, stage only those files, then commit:

```bash
pnpm --dir web exec prettier --write src/content/interests/pnku-website.zh.mdx src/content/interests/pnku-website.en.mdx src/content/interests.test.ts tests/e2e/site.spec.ts
pnpm --dir web test src/content/interests.test.ts
git add -- web/src/content/interests/pnku-website.zh.mdx web/src/content/interests/pnku-website.en.mdx web/src/content/interests.test.ts web/tests/e2e/site.spec.ts
git diff --cached --check
git commit -m "Add PnKU interest case study"
```

---

### Task 4: Full verification and clean handoff

**Files:**

- Verify only; all formatting must already have been applied in Tasks 1–3.

**Interfaces:**

- Consumes: all Task 1–3 outputs.
- Produces: evidence that the website, content, responsive behavior, SEO, and accessibility remain valid.

- [ ] **Step 1: Check formatting and inspect the exact change set**

Run:

```bash
pnpm format:check
git diff --check
git status --short
git diff --stat HEAD~3..HEAD
```

Expected: formatting and diff checks pass. If they fail, return to the task that owns the file, correct it, rerun that task's tests, and preserve unrelated user changes.

- [ ] **Step 2: Run targeted verification once more**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/interests.test.ts src/content/assets.test.ts src/lib/interests.test.ts src/lib/i18n.test.ts src/components/InterestGroups.test.ts
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "interest|ScoreMJ|MCR Helper|PnKU"
```

Expected: all targeted checks pass and the build reports 19 static pages.

- [ ] **Step 3: Run the repository verification gate**

First check that Docker is available without changing Docker state:

```bash
docker info
```

If Docker is available, run:

```bash
pnpm verify
```

This covers formatting, lint, script tests, Vitest, Astro type checking, both LaTeX resumes, the static build, Playwright, and axe.

If Docker is unavailable, do not claim full `pnpm verify` success. Record the resume-build blocker and run the complete web-only fallback:

```bash
pnpm format:check
pnpm lint
pnpm test:scripts
pnpm --dir web test
pnpm typecheck
pnpm build:web
pnpm test:e2e
```

- [ ] **Step 4: Confirm repository and compliance boundaries**

Run:

```bash
git diff --check
git status --short
rg --files web/public/assets/interests/pnku | sort
```

Expected:

- Worktree is clean.
- The PnKU directory contains exactly the two approved WebP files.
- No PNG/JPEG source, credential, local absolute path, current-competition URL, deployment config, or GitHub Action was added.
- No push or deployment was performed.

## Commit Sequence

1. `Group interest projects by category`
2. `Optimize PnKU portfolio assets`
3. `Add PnKU interest case study`

The already-approved design remains in commit `48368db Document PnKU interest grouping design`.
