# Vehicle Training Map Editor Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the approved Chinese and English Vehicle Training Map Editor case study through the existing work Content Collection, routes, project cards, and detail template.

**Architecture:** Add two authored MDX documents with one shared `translationKey` and slug. Use the existing work schema, published-content selectors, localized routes, detail template, and confidentiality UI without changing production TypeScript or Astro components. Prove metadata and translation pairing through a Content Collection integration test, then prove the complete reader experience through Playwright.

**Tech Stack:** Astro 7 static output, Astro Content Collections, MDX, TypeScript, Vitest, Playwright, and axe.

## Global Constraints

- Follow `specs/vehicle-training-map-editor-spec.md` as the authoritative source for every metadata value and paragraph.
- Create exactly `vehicle-training-map-editor.zh.mdx` and `vehicle-training-map-editor.en.mdx` under `web/src/content/work/`.
- Publish both entries with `featured: true`, `draft: false`, and `confidential: true`.
- Associate the project publicly with `KeyBridge Technologies`.
- Do not add a `coverImage`, `links`, project image directory, screenshot, reconstructed UI, logo, diagram, source code, downloadable file, or live demo.
- Do not claim final production release, long-term adoption, performance benchmarks, frame rates, or business metrics.
- Do not modify the content schema, selectors, routes, components, resume, dependencies, deployment configuration, or Cloudflare configuration.
- Preserve `web/public/assets/work/` exactly as found. Do not stage its existing untracked TikTok images or `.DS_Store` in any commit for this case study.
- Use strict TDD: add tests and observe the missing-content failures before creating either MDX entry.
- Keep all deployment actions local and explicit; this plan does not deploy the site.

---

### Task 1: Add failing Content Collection coverage

**Files:**

- Create: `web/src/content/work.test.ts`
- Read: `web/src/content/schema.ts`
- Read: `web/src/lib/content.ts`

**Interfaces:**

- Consumes: `getCollection("work")`, `getPublishedWork(locale)`, and `getTranslationEntries()`.
- Produces: a regression test for the two approved entries, their publication metadata, localization, confidentiality boundary, and translation pairing.

- [ ] **Step 1: Write the missing-entry integration test**

Create `web/src/content/work.test.ts` with real Content Collection calls and literal expected metadata:

```ts
import { getCollection } from "astro:content";
import { describe, expect, it } from "vitest";

import { getPublishedWork, getTranslationEntries } from "@/lib/content";

const translationKey = "vehicle-training-map-editor";

describe("vehicle training map editor content", () => {
  it("publishes the approved bilingual confidential case study", async () => {
    const entries = (await getCollection("work")).filter(
      ({ data }) => data.translationKey === translationKey,
    );
    const byLocale = Object.fromEntries(
      entries.map(({ data }) => [data.locale, data]),
    );

    expect(entries).toHaveLength(2);
    expect(byLocale.zh).toMatchObject({
      locale: "zh",
      slug: "vehicle-training-map-editor",
      title: "车辆培训场景地图编辑器",
      organization: "KeyBridge Technologies",
      role: "独立前端开发",
      featured: true,
      draft: false,
      confidential: true,
      tags: [
        "Vue",
        "Quasar",
        "SVG",
        "Viewport-based Rendering",
        "Interactive Editor",
      ],
      links: [],
    });
    expect(byLocale.en).toMatchObject({
      locale: "en",
      slug: "vehicle-training-map-editor",
      title: "Vehicle Training Map Editor",
      organization: "KeyBridge Technologies",
      role: "Sole Frontend Engineer",
      featured: true,
      draft: false,
      confidential: true,
      links: [],
    });
    expect(byLocale.zh).not.toHaveProperty("coverImage");
    expect(byLocale.en).not.toHaveProperty("coverImage");
    expect(byLocale.zh.startedAt.toISOString().slice(0, 7)).toBe("2024-03");
    expect(byLocale.zh.endedAt?.toISOString().slice(0, 7)).toBe("2024-05");
  });

  it("connects published entries by locale and translation key", async () => {
    const zh = await getPublishedWork("zh");
    const en = await getPublishedWork("en");
    const translations = (await getTranslationEntries()).filter(
      (entry) => entry.translationKey === translationKey,
    );

    expect(zh.map(({ data }) => data.title)).toContain(
      "车辆培训场景地图编辑器",
    );
    expect(en.map(({ data }) => data.title)).toContain(
      "Vehicle Training Map Editor",
    );
    expect(translations).toEqual(
      expect.arrayContaining([
        {
          collection: "work",
          locale: "zh",
          translationKey,
          slug: "vehicle-training-map-editor",
        },
        {
          collection: "work",
          locale: "en",
          translationKey,
          slug: "vehicle-training-map-editor",
        },
      ]),
    );
  });
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```bash
pnpm --dir web test src/content/work.test.ts
```

Expected: FAIL because the work collection contains no entry with `translationKey: vehicle-training-map-editor`; the first test receives zero entries and the published selectors contain neither localized title.

---

### Task 2: Add failing browser coverage

**Files:**

- Modify: `web/tests/e2e/site.spec.ts`

**Interfaces:**

- Consumes: the existing homepage, work listings, localized detail routes, language switcher, confidentiality messages, and article markup.
- Produces: end-to-end regression coverage for publication, routing, localization, content, confidentiality, asset omission, accessibility, and mobile overflow.

- [ ] **Step 1: Extend the accessibility route matrix**

Add both detail paths to `publicRoutes`:

```ts
"/work/vehicle-training-map-editor/",
"/en/work/vehicle-training-map-editor/",
```

- [ ] **Step 2: Add a bilingual publication and routing test**

Add a Playwright test that performs these literal checks:

```ts
test("publishes the bilingual vehicle training map editor case study", async ({
  page,
}) => {
  await page.goto("/");
  const zhCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "车辆培训场景地图编辑器" }),
  });
  await expect(zhCard).toBeVisible();
  await expect(zhCard.getByRole("link", { name: "查看详情" })).toHaveAttribute(
    "href",
    "/work/vehicle-training-map-editor/",
  );

  await page.goto("/work/");
  const zhListCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "车辆培训场景地图编辑器" }),
  });
  await zhListCard.getByRole("link", { name: "查看详情" }).click();
  await expect(page).toHaveURL(/\/work\/vehicle-training-map-editor\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "车辆培训场景地图编辑器" }),
  ).toBeVisible();
  await expect(page.getByText("KeyBridge Technologies")).toBeVisible();
  await expect(page.getByText("独立前端开发")).toBeVisible();
  await expect(page.getByText("部分信息因保密要求已省略")).toBeVisible();
  await expect(page.getByText("1,000 × 1,000")).toBeVisible();
  await expect(page.locator("article img")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "外部链接" })).toHaveCount(0);

  await expect(
    page.getByRole("link", { name: "Switch to English" }).first(),
  ).toHaveAttribute("href", "/en/work/vehicle-training-map-editor/");
  await page.getByRole("link", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/work\/vehicle-training-map-editor\/$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Vehicle Training Map Editor",
    }),
  ).toBeVisible();
  await expect(page.getByText("Sole Frontend Engineer")).toBeVisible();
  await expect(
    page.getByText("Some details are omitted for confidentiality"),
  ).toBeVisible();
});
```

Use the project card scoped by its heading if additional work entries exist; do not select the first generic “Read more” link globally.

- [ ] **Step 3: Add a detail-page overflow check**

Add one test that sets a 375 × 812 viewport, opens the Chinese detail route, and asserts:

```ts
const hasOverflow = await page.evaluate(
  () =>
    document.documentElement.scrollWidth > document.documentElement.clientWidth,
);
expect(hasOverflow).toBe(false);
```

- [ ] **Step 4: Build and run focused Playwright tests to verify RED**

Run:

```bash
pnpm build:web
pnpm --dir web exec playwright test --grep "vehicle training map editor|detail page"
```

Expected: FAIL because neither localized detail route is generated and no homepage or listing card exists.

If port 4321 is occupied, identify the process first and do not terminate a user-owned process. Run the focused test only when the configured port is available.

---

### Task 3: Author the approved bilingual MDX entries

**Files:**

- Create: `web/src/content/work/vehicle-training-map-editor.zh.mdx`
- Create: `web/src/content/work/vehicle-training-map-editor.en.mdx`
- Modify: `specs/vehicle-training-map-editor-spec.md`

**Interfaces:**

- Consumes: `workSchema` and every exact frontmatter/body value in the approved spec.
- Produces: published localized project cards and detail routes connected by `translationKey: vehicle-training-map-editor`.

- [ ] **Step 1: Create the Chinese entry exactly from the spec**

Copy the Chinese frontmatter and body from the `Chinese entry` section of `specs/vehicle-training-map-editor-spec.md`. Do not add `coverImage` or `links`. Keep `startedAt` and `endedAt` as quoted year-month strings if YAML parsing would otherwise coerce them inconsistently:

```yaml
startedAt: "2024-03"
endedAt: "2024-05"
```

- [ ] **Step 2: Create the English entry exactly from the spec**

Copy the English frontmatter and body from the `English entry` section of the approved spec. Use the same translation key and slug as Chinese, and do not add fields absent from the spec.

- [ ] **Step 3: Mark the written spec approved for implementation**

Replace its status sentence with:

```text
Approved for implementation.
```

- [ ] **Step 4: Run Content Collection tests and verify GREEN**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/work.test.ts
```

Expected: PASS. The new integration tests find exactly two localized entries, both published and confidential, with no cover image or links.

- [ ] **Step 5: Build and run focused browser tests and verify GREEN**

Run:

```bash
pnpm build:web
pnpm --dir web exec playwright test --grep "vehicle training map editor|detail page"
```

Expected: PASS in both Playwright projects. Both localized routes exist, language switching is paired, the confidentiality notice is visible, no image or links section is rendered, and the mobile detail page has no horizontal overflow.

- [ ] **Step 6: Format, verify the full repository, and inspect scope**

Run:

```bash
pnpm --dir web exec prettier --write \
  src/content/work.test.ts \
  src/content/work/vehicle-training-map-editor.zh.mdx \
  src/content/work/vehicle-training-map-editor.en.mdx \
  tests/e2e/site.spec.ts \
  ../specs/vehicle-training-map-editor-spec.md
pnpm verify
git diff --check
git status --short
```

Expected:

- Formatting, lint, script tests, Vitest, type checking, both LaTeX resume builds, Astro static build, Playwright, and axe pass.
- The static build generates 9 pages: the existing 7 plus one Chinese and one English work detail page.
- The only implementation files staged later are the two MDX documents, `work.test.ts`, `site.spec.ts`, and the case-study spec status update.
- `web/public/assets/work/` remains untracked and unchanged.

- [ ] **Step 7: Commit the complete vertical slice**

Stage only explicit files:

```bash
git add \
  specs/vehicle-training-map-editor-spec.md \
  web/src/content/work.test.ts \
  web/src/content/work/vehicle-training-map-editor.zh.mdx \
  web/src/content/work/vehicle-training-map-editor.en.mdx \
  web/tests/e2e/site.spec.ts
git commit -m "Add vehicle training map editor case study"
```

Run `git status --short` after committing. The TikTok asset directory may still appear as untracked; do not describe the entire worktree as clean while that user-owned directory remains.
