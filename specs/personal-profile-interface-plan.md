# Personal Profile Interface Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a validated, incrementally populated bilingual personal-profile interface and render its empty or localized content on the existing homepage without adding real personal data.

**Architecture:** A Zod schema validates a TypeScript source object containing bilingual records. Pure selectors return locale-specific, sorted presentation views, and focused static Astro components render those views. `HomePage.astro` composes the components and chooses profile-derived SEO copy while preserving the current localized empty states.

**Tech Stack:** Node 26.5.0, pnpm 11.13.0, Astro 7, TypeScript 6, Zod through `astro/zod`, Vitest, Astro Container API, Playwright, and axe.

## Global Constraints

- Work in an isolated worktree created with `superpowers:using-git-worktrees` before changing production files.
- Store only confirmed public content; this implementation leaves the profile empty and introduces no real personal data.
- Require both `zh` and `en` for every enabled localized entity; never perform locale fallback.
- Keep UI labels in `web/src/lib/i18n.ts` and personal facts in `web/src/data/profile/profile.ts`.
- Do not add routes, runtime translation, private/hidden fields, resume content, professional content, or personal-interest content.
- Do not add dependencies, GitHub Actions, Cloudflare Git integration, or deployment behavior.
- Write tests first, observe the intended failure, implement the smallest passing behavior, and commit after each task.
- Preserve the current Chinese-root and `/en/` routing, responsive behavior, theme controls, accessibility, SEO domain, and static output.

---

## File map

**Create:**

- `web/src/data/profile/schema.ts` — source schemas, validation rules, and inferred types.
- `web/src/data/profile/profile.ts` — valid empty public profile source.
- `web/src/data/profile/schema.test.ts` — schema and privacy-boundary tests with synthetic fixtures.
- `web/src/data/profile/selectors.ts` — locale selection and stable display ordering.
- `web/src/data/profile/selectors.test.ts` — selector behavior and immutability tests.
- `web/src/components/profile/ProfileHero.astro` — identity or localized hero fallback.
- `web/src/components/profile/EducationSection.astro` — localized education list or empty state.
- `web/src/components/profile/SkillsAchievementsSection.astro` — skill/achievement regions or empty state.
- `web/src/components/profile/ContactSection.astro` — protocol-aware public links or empty state.
- `web/src/components/profile/ProfileSections.test.ts` — Astro Container rendering tests.
- `web/src/lib/home.ts` — profile-aware homepage description selection.
- `web/src/lib/home.test.ts` — SEO description selection tests.

**Modify:**

- `web/vitest.config.ts` — load Astro's Vite configuration so `.astro` component tests compile.
- `web/src/lib/i18n.ts` — add only profile-section UI labels.
- `web/src/components/HomePage.astro` — load the localized profile and compose static profile components.

**Verify without modification:**

- `web/src/layouts/BaseLayout.astro` — already maps the supplied description to meta and Open Graph tags.
- `web/tests/e2e/site.spec.ts` — existing bilingual, responsive, SEO, resume, and axe coverage.
- `web/src/content/interests/` and `web/src/content/work/` — remain empty.
- `resume/` — remains unchanged.

---

### Task 1: Profile schema and valid empty source

**Files:**

- Create: `web/src/data/profile/schema.test.ts`
- Create: `web/src/data/profile/schema.ts`
- Create: `web/src/data/profile/profile.ts`

**Interfaces:**

- Consumes: `z` from `astro/zod`.
- Produces: `profileSchema`, `ProfileSource`, `ValidatedProfile`, and `profileSource`.
- `profileSchema.parse(profileSource)` must return a root object whose four array sections are present and empty.

- [ ] **Step 1: Write schema tests before the module exists**

Create `web/src/data/profile/schema.test.ts`:

```ts
import { describe, expect, it } from "vitest";

import { profileSource } from "./profile";
import { profileSchema } from "./schema";

const bilingualIdentity = {
  zh: {
    displayName: "示例姓名",
    headline: "示例职业定位",
    summary: "仅用于自动化测试的中文简介。",
  },
  en: {
    displayName: "Example Name",
    headline: "Example Professional Headline",
    summary: "An English summary used only by automated tests.",
  },
};

const completeFixture = {
  identity: bilingualIdentity,
  education: [
    {
      id: "example-education",
      startedAt: "2020-08",
      endedAt: "2022-05",
      url: "https://example.edu",
      zh: {
        school: "示例大学",
        degree: "示例学位",
        field: "示例专业",
        details: "仅用于测试。",
      },
      en: {
        school: "Example University",
        degree: "Example Degree",
        field: "Example Field",
        details: "Used only for tests.",
      },
    },
  ],
  skillGroups: [
    {
      id: "example-skills",
      zh: { title: "示例技能", items: ["TypeScript"] },
      en: { title: "Example skills", items: ["TypeScript"] },
    },
  ],
  achievements: [
    {
      id: "example-achievement",
      date: "2022-06",
      url: "https://example.com/achievement",
      zh: { title: "示例成就", summary: "仅用于测试。" },
      en: { title: "Example achievement", summary: "Used only for tests." },
    },
  ],
  links: [
    {
      id: "example-github",
      kind: "github",
      label: "GitHub",
      url: "https://github.com/example",
    },
    {
      id: "example-email",
      kind: "email",
      label: "Email",
      url: "mailto:public@example.com",
    },
  ],
};

describe("profileSchema", () => {
  it("accepts the repository's empty public profile", () => {
    expect(profileSchema.parse(profileSource)).toEqual({
      education: [],
      skillGroups: [],
      achievements: [],
      links: [],
    });
  });

  it("accepts a complete bilingual fixture", () => {
    expect(profileSchema.safeParse(completeFixture).success).toBe(true);
  });

  it("rejects an enabled entity without both locales", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      identity: { zh: bilingualIdentity.zh },
    });
    expect(result.success).toBe(false);
  });

  it.each(["2022-00", "2022-13", "22-01", "2022-1"])(
    "rejects invalid year-month value %s",
    (startedAt) => {
      const result = profileSchema.safeParse({
        ...completeFixture,
        education: [{ ...completeFixture.education[0], startedAt }],
      });
      expect(result.success).toBe(false);
    },
  );

  it("rejects education that ends before it starts", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      education: [
        {
          ...completeFixture.education[0],
          startedAt: "2022-08",
          endedAt: "2022-05",
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects duplicate IDs within a section", () => {
    const entry = completeFixture.education[0];
    const result = profileSchema.safeParse({
      ...completeFixture,
      education: [entry, { ...entry }],
    });
    expect(result.success).toBe(false);
  });

  it.each([
    { kind: "website", url: "http://example.com" },
    { kind: "email", url: "https://example.com/contact" },
    { kind: "github", url: "mailto:public@example.com" },
  ])("rejects $kind link with $url", ({ kind, url }) => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      links: [{ id: "invalid-link", kind, label: "Invalid", url }],
    });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run the focused test and verify RED**

Run:

```sh
pnpm --dir web exec vitest run src/data/profile/schema.test.ts
```

Expected: FAIL because `./profile` and `./schema` do not exist.

- [ ] **Step 3: Implement the schema**

Create `web/src/data/profile/schema.ts`:

```ts
import { z } from "astro/zod";

const trimmedText = z.string().trim().min(1);
const idSchema = trimmedText.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const yearMonthSchema = z.string().regex(/^\d{4}-(?:0[1-9]|1[0-2])$/);
const httpsUrlSchema = z
  .url()
  .refine((value) => new URL(value).protocol === "https:", {
    message: "URL must use HTTPS",
  });

function bilingual<T extends z.ZodType>(contentSchema: T) {
  return z.object({ zh: contentSchema, en: contentSchema });
}

const identityContentSchema = z.object({
  displayName: trimmedText,
  headline: trimmedText,
  summary: trimmedText,
});

const educationContentSchema = z.object({
  school: trimmedText,
  degree: trimmedText,
  field: trimmedText,
  details: trimmedText.optional(),
});

const educationSchema = z
  .object({
    id: idSchema,
    startedAt: yearMonthSchema,
    endedAt: yearMonthSchema.optional(),
    url: httpsUrlSchema.optional(),
    zh: educationContentSchema,
    en: educationContentSchema,
  })
  .refine(({ startedAt, endedAt }) => !endedAt || endedAt >= startedAt, {
    message: "endedAt cannot precede startedAt",
    path: ["endedAt"],
  });

const skillGroupContentSchema = z.object({
  title: trimmedText,
  items: z.array(trimmedText).min(1),
});

const skillGroupSchema = z.object({
  id: idSchema,
  zh: skillGroupContentSchema,
  en: skillGroupContentSchema,
});

const achievementContentSchema = z.object({
  title: trimmedText,
  summary: trimmedText.optional(),
});

const achievementSchema = z.object({
  id: idSchema,
  date: yearMonthSchema.optional(),
  url: httpsUrlSchema.optional(),
  zh: achievementContentSchema,
  en: achievementContentSchema,
});

const publicLinkSchema = z
  .object({
    id: idSchema,
    kind: z.enum(["github", "linkedin", "email", "website", "other"]),
    label: trimmedText,
    url: trimmedText,
  })
  .superRefine(({ kind, url }, context) => {
    let protocol: string;
    try {
      protocol = new URL(url).protocol;
    } catch {
      context.addIssue({
        code: "custom",
        path: ["url"],
        message: "Invalid URL",
      });
      return;
    }

    const expectedProtocol = kind === "email" ? "mailto:" : "https:";
    if (protocol !== expectedProtocol) {
      context.addIssue({
        code: "custom",
        path: ["url"],
        message: `${kind} links must use ${expectedProtocol}`,
      });
    }
  });

export const profileSchema = z
  .object({
    identity: bilingual(identityContentSchema).optional(),
    education: z.array(educationSchema).default([]),
    skillGroups: z.array(skillGroupSchema).default([]),
    achievements: z.array(achievementSchema).default([]),
    links: z.array(publicLinkSchema).default([]),
  })
  .superRefine((profile, context) => {
    for (const section of [
      "education",
      "skillGroups",
      "achievements",
      "links",
    ] as const) {
      const seen = new Set<string>();
      profile[section].forEach(({ id }, index) => {
        if (seen.has(id)) {
          context.addIssue({
            code: "custom",
            path: [section, index, "id"],
            message: `Duplicate ${section} id: ${id}`,
          });
        }
        seen.add(id);
      });
    }
  });

export type ProfileSource = z.input<typeof profileSchema>;
export type ValidatedProfile = z.output<typeof profileSchema>;
```

- [ ] **Step 4: Add the valid empty source**

Create `web/src/data/profile/profile.ts`:

```ts
import type { ProfileSource } from "./schema";

export const profileSource = {
  education: [],
  skillGroups: [],
  achievements: [],
  links: [],
} satisfies ProfileSource;
```

- [ ] **Step 5: Run focused and existing unit tests to verify GREEN**

Run:

```sh
pnpm --dir web exec vitest run src/data/profile/schema.test.ts
pnpm --dir web test
```

Expected: all schema tests and all existing Vitest files pass.

- [ ] **Step 6: Commit Task 1**

```sh
git add web/src/data/profile/schema.ts web/src/data/profile/profile.ts web/src/data/profile/schema.test.ts
git commit -m "Add bilingual public profile schema"
```

---

### Task 2: Pure localized selectors

**Files:**

- Create: `web/src/data/profile/selectors.test.ts`
- Create: `web/src/data/profile/selectors.ts`

**Interfaces:**

- Consumes: `Locale`, `ProfileSource`, `ValidatedProfile`, and `profileSource`.
- Produces: `LocalizedProfile`, `localizeProfile(source, locale)`, and `getProfile(locale)`.
- `localizeProfile` parses synthetic or repository data; `getProfile` is the homepage-facing repository selector.

- [ ] **Step 1: Write selector tests before the module exists**

Create `web/src/data/profile/selectors.test.ts`:

```ts
import { describe, expect, it } from "vitest";

import type { ProfileSource } from "./schema";
import { getProfile, localizeProfile } from "./selectors";

const fixture: ProfileSource = {
  identity: {
    zh: { displayName: "中文姓名", headline: "中文定位", summary: "中文简介" },
    en: {
      displayName: "English Name",
      headline: "English headline",
      summary: "English summary",
    },
  },
  education: [
    {
      id: "older-school",
      startedAt: "2018-08",
      endedAt: "2020-05",
      zh: { school: "较早学校", degree: "学位", field: "专业" },
      en: { school: "Older School", degree: "Degree", field: "Field" },
    },
    {
      id: "current-school",
      startedAt: "2024-08",
      zh: { school: "当前学校", degree: "学位", field: "专业" },
      en: { school: "Current School", degree: "Degree", field: "Field" },
    },
    {
      id: "newer-school",
      startedAt: "2020-08",
      endedAt: "2022-05",
      zh: { school: "较新学校", degree: "学位", field: "专业" },
      en: { school: "Newer School", degree: "Degree", field: "Field" },
    },
  ],
  skillGroups: [
    {
      id: "frontend",
      zh: { title: "前端", items: ["React"] },
      en: { title: "Frontend", items: ["React"] },
    },
  ],
  achievements: [
    {
      id: "undated",
      zh: { title: "无日期成就" },
      en: { title: "Undated achievement" },
    },
    {
      id: "dated",
      date: "2023-06",
      zh: { title: "有日期成就" },
      en: { title: "Dated achievement" },
    },
  ],
  links: [
    {
      id: "website",
      kind: "website",
      label: "Website",
      url: "https://example.com",
    },
  ],
};

describe("profile selectors", () => {
  it("selects exactly the requested locale", () => {
    const zh = localizeProfile(fixture, "zh");
    const en = localizeProfile(fixture, "en");
    expect(zh.identity).toMatchObject({
      displayName: "中文姓名",
      headline: "中文定位",
    });
    expect(en.identity).toMatchObject({
      displayName: "English Name",
      headline: "English headline",
    });
    expect(zh.education[0].school).toBe("当前学校");
    expect(en.education[0].school).toBe("Current School");
  });

  it("sorts education and achievements without mutating source order", () => {
    const educationOrder = fixture.education?.map(({ id }) => id);
    const achievementOrder = fixture.achievements?.map(({ id }) => id);
    const localized = localizeProfile(fixture, "en");

    expect(localized.education.map(({ id }) => id)).toEqual([
      "current-school",
      "newer-school",
      "older-school",
    ]);
    expect(localized.achievements.map(({ id }) => id)).toEqual([
      "dated",
      "undated",
    ]);
    expect(fixture.education?.map(({ id }) => id)).toEqual(educationOrder);
    expect(fixture.achievements?.map(({ id }) => id)).toEqual(achievementOrder);
  });

  it("keeps empty repository sections empty", () => {
    expect(getProfile("zh")).toEqual({
      identity: undefined,
      education: [],
      skillGroups: [],
      achievements: [],
      links: [],
    });
  });
});
```

- [ ] **Step 2: Run the focused test and verify RED**

Run:

```sh
pnpm --dir web exec vitest run src/data/profile/selectors.test.ts
```

Expected: FAIL because `./selectors` does not exist.

- [ ] **Step 3: Implement localized types and selectors**

Create `web/src/data/profile/selectors.ts`:

```ts
import type { Locale } from "@/lib/i18n";

import { profileSource } from "./profile";
import {
  profileSchema,
  type ProfileSource,
  type ValidatedProfile,
} from "./schema";

type Identity = NonNullable<ValidatedProfile["identity"]>[Locale];
type EducationSource = ValidatedProfile["education"][number];
type SkillGroupSource = ValidatedProfile["skillGroups"][number];
type AchievementSource = ValidatedProfile["achievements"][number];

export type LocalizedEducation = Omit<EducationSource, "zh" | "en"> &
  EducationSource[Locale];
export type LocalizedSkillGroup = Omit<SkillGroupSource, "zh" | "en"> &
  SkillGroupSource[Locale];
export type LocalizedAchievement = Omit<AchievementSource, "zh" | "en"> &
  AchievementSource[Locale];

export interface LocalizedProfile {
  identity: Identity | undefined;
  education: LocalizedEducation[];
  skillGroups: LocalizedSkillGroup[];
  achievements: LocalizedAchievement[];
  links: ValidatedProfile["links"];
}

function localizedEntry<T extends { zh: object; en: object }>(
  entry: T,
  locale: Locale,
) {
  const { zh, en, ...shared } = entry;
  return { ...shared, ...(locale === "zh" ? zh : en) };
}

export function localizeProfile(
  source: ProfileSource,
  locale: Locale,
): LocalizedProfile {
  const profile = profileSchema.parse(source);
  const education = profile.education
    .map((entry) => localizedEntry(entry, locale) as LocalizedEducation)
    .toSorted((left, right) => {
      const leftEnd = left.endedAt ?? "9999-12";
      const rightEnd = right.endedAt ?? "9999-12";
      return (
        rightEnd.localeCompare(leftEnd) ||
        right.startedAt.localeCompare(left.startedAt)
      );
    });
  const achievements = profile.achievements
    .map((entry, index) => ({
      entry: localizedEntry(entry, locale) as LocalizedAchievement,
      index,
    }))
    .toSorted((left, right) => {
      if (left.entry.date && right.entry.date) {
        return right.entry.date.localeCompare(left.entry.date);
      }
      if (left.entry.date) return -1;
      if (right.entry.date) return 1;
      return left.index - right.index;
    })
    .map(({ entry }) => entry);

  return {
    identity: profile.identity?.[locale],
    education,
    skillGroups: profile.skillGroups.map(
      (entry) => localizedEntry(entry, locale) as LocalizedSkillGroup,
    ),
    achievements,
    links: [...profile.links],
  };
}

export function getProfile(locale: Locale): LocalizedProfile {
  return localizeProfile(profileSource, locale);
}
```

- [ ] **Step 4: Run focused tests, type checks, and all unit tests to verify GREEN**

Run:

```sh
pnpm --dir web exec vitest run src/data/profile/selectors.test.ts
pnpm typecheck
pnpm test
```

Expected: all commands exit 0; Astro reports 0 errors, 0 warnings, and 0 hints.

- [ ] **Step 5: Commit Task 2**

```sh
git add web/src/data/profile/selectors.ts web/src/data/profile/selectors.test.ts
git commit -m "Add localized profile selectors"
```

---

### Task 3: Static profile presentation components

**Files:**

- Create: `web/src/components/profile/ProfileSections.test.ts`
- Create: `web/src/components/profile/ProfileHero.astro`
- Create: `web/src/components/profile/EducationSection.astro`
- Create: `web/src/components/profile/SkillsAchievementsSection.astro`
- Create: `web/src/components/profile/ContactSection.astro`
- Modify: `web/vitest.config.ts`
- Modify: `web/src/lib/i18n.ts`

**Interfaces:**

- Consumes: `LocalizedProfile` and its exported entity types from Task 2.
- Produces: four static Astro components that receive localized values plus UI labels as props.
- Adds `messages.profile.present`, `messages.profile.skillGroups`, and `messages.profile.achievements` in both locales.

- [ ] **Step 1: Enable Astro component compilation in Vitest**

Replace `web/vitest.config.ts` with:

```ts
import { fileURLToPath } from "node:url";

import { getViteConfig } from "astro/config";

export default getViteConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
```

- [ ] **Step 2: Write rendering tests before the components exist**

Create `web/src/components/profile/ProfileSections.test.ts`:

```ts
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";

import ContactSection from "./ContactSection.astro";
import EducationSection from "./EducationSection.astro";
import ProfileHero from "./ProfileHero.astro";
import SkillsAchievementsSection from "./SkillsAchievementsSection.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe("profile presentation", () => {
  it("renders confirmed identity and the fallback when identity is absent", async () => {
    const populated = await container.renderToString(ProfileHero, {
      props: {
        eyebrow: "Portfolio",
        fallbackTitle: "Fallback title",
        fallbackSummary: "Fallback summary",
        identity: {
          displayName: "Example Name",
          headline: "Example Headline",
          summary: "Example Summary",
        },
      },
    });
    const empty = await container.renderToString(ProfileHero, {
      props: {
        eyebrow: "Portfolio",
        fallbackTitle: "Fallback title",
        fallbackSummary: "Fallback summary",
      },
    });

    expect(populated).toContain("Example Name");
    expect(populated).toContain("Example Headline");
    expect(populated).toContain("Example Summary");
    expect(empty).toContain("Fallback title");
    expect(empty).toContain("Fallback summary");
  });

  it("renders education or its empty state", async () => {
    const populated = await container.renderToString(EducationSection, {
      props: {
        title: "Education",
        emptyMessage: "No education",
        presentLabel: "Present",
        entries: [
          {
            id: "example-school",
            startedAt: "2024-08",
            school: "Example School",
            degree: "Example Degree",
            field: "Example Field",
          },
        ],
      },
    });
    const empty = await container.renderToString(EducationSection, {
      props: {
        title: "Education",
        emptyMessage: "No education",
        presentLabel: "Present",
        entries: [],
      },
    });

    expect(populated).toContain("Example School");
    expect(populated).toMatch(/2024-08<\/time>\s*–\s*Present/);
    expect(empty).toContain("No education");
  });

  it("omits empty skill or achievement subregions independently", async () => {
    const html = await container.renderToString(SkillsAchievementsSection, {
      props: {
        title: "Skills & achievements",
        skillGroupsTitle: "Skills",
        achievementsTitle: "Achievements",
        emptyMessage: "No skills or achievements",
        skillGroups: [
          { id: "frontend", title: "Frontend", items: ["React", "TypeScript"] },
        ],
        achievements: [],
      },
    });

    expect(html).toContain("Frontend");
    expect(html).toContain("TypeScript");
    expect(html).not.toContain(">Achievements<");
    expect(html).not.toContain("No skills or achievements");
  });

  it("uses safe target behavior for HTTPS and mailto links", async () => {
    const html = await container.renderToString(ContactSection, {
      props: {
        title: "Contact",
        emptyMessage: "No links",
        links: [
          {
            id: "website",
            kind: "website",
            label: "Website",
            url: "https://example.com",
          },
          {
            id: "email",
            kind: "email",
            label: "Email",
            url: "mailto:public@example.com",
          },
        ],
      },
    });

    expect(html).toMatch(/href="https:\/\/example\.com"[^>]*target="_blank"/);
    expect(html).toMatch(/href="https:\/\/example\.com"[^>]*rel="noreferrer"/);
    expect(html).toMatch(/href="mailto:public@example\.com"/);
    expect(html).not.toMatch(
      /href="mailto:public@example\.com"[^>]*target="_blank"/,
    );
  });
});
```

- [ ] **Step 3: Run the focused test and verify RED**

Run:

```sh
pnpm --dir web exec vitest run src/components/profile/ProfileSections.test.ts
```

Expected: FAIL because the four `.astro` components do not exist.

- [ ] **Step 4: Add profile UI labels to both locales**

Add beside the existing `home` messages in each locale in `web/src/lib/i18n.ts`:

```ts
// zh
profile: {
  present: "至今",
  skillGroups: "技能",
  achievements: "成就",
},

// en
profile: {
  present: "Present",
  skillGroups: "Skills",
  achievements: "Achievements",
},
```

- [ ] **Step 5: Implement `ProfileHero.astro`**

```astro
---
import type { LocalizedProfile } from "@/data/profile/selectors";

interface Props {
  eyebrow: string;
  fallbackTitle: string;
  fallbackSummary: string;
  identity?: LocalizedProfile["identity"];
}

const { eyebrow, fallbackTitle, fallbackSummary, identity } = Astro.props;
---

<section class="container-shell section-shell grid min-h-[68vh] content-center gap-6">
  <p class="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
    {eyebrow}
  </p>
  <h1 class="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
    {identity?.displayName ?? fallbackTitle}
  </h1>
  {identity && <p class="max-w-3xl text-2xl font-medium sm:text-3xl">{identity.headline}</p>}
  <p class="max-w-2xl text-lg text-[var(--muted-foreground)] sm:text-xl">
    {identity?.summary ?? fallbackSummary}
  </p>
</section>
```

- [ ] **Step 6: Implement `EducationSection.astro`**

```astro
---
import type { LocalizedEducation } from "@/data/profile/selectors";

interface Props {
  title: string;
  emptyMessage: string;
  presentLabel: string;
  entries: LocalizedEducation[];
}

const { title, emptyMessage, presentLabel, entries } = Astro.props;
---

<section id="education" class="container-shell section-shell border-t border-[var(--border)]" aria-labelledby="education-title">
  <h2 id="education-title" class="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
  {entries.length === 0 ? (
    <div class="empty-state mt-8">{emptyMessage}</div>
  ) : (
    <ol class="mt-8 grid gap-4">
      {entries.map((entry) => (
        <li class="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 class="text-xl font-semibold">{entry.school}</h3>
              <p class="text-[var(--muted-foreground)]">{entry.degree} · {entry.field}</p>
            </div>
            <p class="shrink-0 text-sm text-[var(--muted-foreground)]">
              <time datetime={entry.startedAt}>{entry.startedAt}</time> –
              {entry.endedAt ? <time datetime={entry.endedAt}>{entry.endedAt}</time> : presentLabel}
            </p>
          </div>
          {entry.details && <p class="mt-4">{entry.details}</p>}
          {entry.url && <a class="mt-4 inline-flex min-h-11 items-center text-[var(--accent)]" href={entry.url} target="_blank" rel="noreferrer">{entry.school}</a>}
        </li>
      ))}
    </ol>
  )}
</section>
```

- [ ] **Step 7: Implement `SkillsAchievementsSection.astro`**

```astro
---
import type { LocalizedAchievement, LocalizedSkillGroup } from "@/data/profile/selectors";

interface Props {
  title: string;
  skillGroupsTitle: string;
  achievementsTitle: string;
  emptyMessage: string;
  skillGroups: LocalizedSkillGroup[];
  achievements: LocalizedAchievement[];
}

const { title, skillGroupsTitle, achievementsTitle, emptyMessage, skillGroups, achievements } = Astro.props;
const isEmpty = skillGroups.length === 0 && achievements.length === 0;
---

<section id="skills" class="container-shell section-shell border-t border-[var(--border)]" aria-labelledby="skills-title">
  <h2 id="skills-title" class="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
  {isEmpty ? (
    <div class="empty-state mt-8">{emptyMessage}</div>
  ) : (
    <div class="mt-8 grid gap-10 lg:grid-cols-2">
      {skillGroups.length > 0 && (
        <div>
          <h3 class="text-xl font-semibold">{skillGroupsTitle}</h3>
          <div class="mt-4 grid gap-4">
            {skillGroups.map((group) => (
              <section class="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h4 class="font-semibold">{group.title}</h4>
                <ul class="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => <li class="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-sm">{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
      {achievements.length > 0 && (
        <div>
          <h3 class="text-xl font-semibold">{achievementsTitle}</h3>
          <ol class="mt-4 grid gap-4">
            {achievements.map((achievement) => (
              <li class="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
                {achievement.date && <time class="text-sm text-[var(--muted-foreground)]" datetime={achievement.date}>{achievement.date}</time>}
                <h4 class="font-semibold">{achievement.title}</h4>
                {achievement.summary && <p class="mt-2 text-[var(--muted-foreground)]">{achievement.summary}</p>}
                {achievement.url && <a class="mt-3 inline-flex min-h-11 items-center text-[var(--accent)]" href={achievement.url} target="_blank" rel="noreferrer">{achievement.title}</a>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )}
</section>
```

- [ ] **Step 8: Implement `ContactSection.astro`**

```astro
---
import type { LocalizedProfile } from "@/data/profile/selectors";

interface Props {
  title: string;
  emptyMessage: string;
  links: LocalizedProfile["links"];
}

const { title, emptyMessage, links } = Astro.props;
---

<section id="contact" class="container-shell section-shell border-t border-[var(--border)]" aria-labelledby="contact-title">
  <h2 id="contact-title" class="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
  {links.length === 0 ? (
    <div class="empty-state mt-8">{emptyMessage}</div>
  ) : (
    <ul class="mt-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <li>
          <a
            class="inline-flex min-h-11 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 font-medium text-[var(--accent)]"
            href={link.url}
            target={link.kind === "email" ? undefined : "_blank"}
            rel={link.kind === "email" ? undefined : "noreferrer"}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )}
</section>
```

- [ ] **Step 9: Run component tests and all unit tests to verify GREEN**

Run:

```sh
pnpm --dir web exec vitest run src/components/profile/ProfileSections.test.ts
pnpm test
pnpm typecheck
```

Expected: all commands exit 0 with no test failures or type diagnostics.

- [ ] **Step 10: Commit Task 3**

```sh
git add web/vitest.config.ts web/src/lib/i18n.ts web/src/components/profile
git commit -m "Add static profile sections"
```

---

### Task 4: Homepage composition and profile-aware SEO

**Files:**

- Create: `web/src/lib/home.test.ts`
- Create: `web/src/lib/home.ts`
- Modify: `web/src/components/HomePage.astro`

**Interfaces:**

- Consumes: `getProfile(locale)`, `LocalizedProfile`, profile UI messages, and all four Task 3 components.
- Produces: `getHomeDescription(profile, fallback)` and an unchanged route surface whose homepage renders structured profile sections.
- `BaseLayout.astro` continues to receive one localized description string and requires no change.

- [ ] **Step 1: Write the SEO selection test before the helper exists**

Create `web/src/lib/home.test.ts`:

```ts
import { describe, expect, it } from "vitest";

import type { LocalizedProfile } from "@/data/profile/selectors";
import { getHomeDescription } from "./home";

const emptyProfile: LocalizedProfile = {
  identity: undefined,
  education: [],
  skillGroups: [],
  achievements: [],
  links: [],
};

describe("getHomeDescription", () => {
  it("uses the localized identity summary when present", () => {
    expect(
      getHomeDescription(
        {
          ...emptyProfile,
          identity: {
            displayName: "Example Name",
            headline: "Example Headline",
            summary: "Confirmed public summary",
          },
        },
        "Fallback summary",
      ),
    ).toBe("Confirmed public summary");
  });

  it("uses the existing localized fallback for an empty profile", () => {
    expect(getHomeDescription(emptyProfile, "Fallback summary")).toBe(
      "Fallback summary",
    );
  });
});
```

- [ ] **Step 2: Run the focused test and verify RED**

Run:

```sh
pnpm --dir web exec vitest run src/lib/home.test.ts
```

Expected: FAIL because `./home` does not exist.

- [ ] **Step 3: Implement the SEO description helper**

Create `web/src/lib/home.ts`:

```ts
import type { LocalizedProfile } from "@/data/profile/selectors";

export function getHomeDescription(
  profile: LocalizedProfile,
  fallback: string,
): string {
  return profile.identity?.summary ?? fallback;
}
```

- [ ] **Step 4: Replace inline profile placeholders in `HomePage.astro` with composed components**

Add these imports to the frontmatter:

```ts
import ContactSection from "@/components/profile/ContactSection.astro";
import EducationSection from "@/components/profile/EducationSection.astro";
import ProfileHero from "@/components/profile/ProfileHero.astro";
import SkillsAchievementsSection from "@/components/profile/SkillsAchievementsSection.astro";
import { getProfile } from "@/data/profile/selectors";
import { getHomeDescription } from "@/lib/home";
```

After `const messages = getMessages(locale);`, add:

```ts
const profile = getProfile(locale);
const description = getHomeDescription(profile, messages.home.summary);
```

Change the `BaseLayout` description prop:

```astro
description={description}
```

Replace the existing hero `<section>` with:

```astro
<ProfileHero
  eyebrow={messages.home.eyebrow}
  fallbackTitle={messages.home.title}
  fallbackSummary={messages.home.summary}
  identity={profile.identity}
/>
```

Replace the existing education, skills, and contact sections with:

```astro
<EducationSection
  title={messages.home.education}
  emptyMessage={messages.empty.education}
  presentLabel={messages.profile.present}
  entries={profile.education}
/>

<SkillsAchievementsSection
  title={messages.home.skills}
  skillGroupsTitle={messages.profile.skillGroups}
  achievementsTitle={messages.profile.achievements}
  emptyMessage={messages.empty.skills}
  skillGroups={profile.skillGroups}
  achievements={profile.achievements}
/>

<ContactSection
  title={messages.home.contact}
  emptyMessage={messages.empty.contact}
  links={profile.links}
/>
```

Keep the work and interest sections byte-for-byte equivalent except for formatting performed by Prettier.

- [ ] **Step 5: Verify the focused behavior, complete static build, and browser suite**

Run:

```sh
pnpm --dir web exec vitest run src/lib/home.test.ts
pnpm test
pnpm typecheck
pnpm build:web
pnpm test:e2e
```

Expected:

- Unit tests pass.
- Astro check reports 0 errors, 0 warnings, and 0 hints.
- Static build produces the same seven routes and production-domain sitemap.
- Playwright reports no failed tests; the desktop-only skip for the mobile-menu test remains expected.

- [ ] **Step 6: Commit Task 4**

```sh
git add web/src/lib/home.ts web/src/lib/home.test.ts web/src/components/HomePage.astro
git commit -m "Connect profile data to the homepage"
```

---

### Task 5: Full verification, privacy audit, and interview handoff

**Files:**

- Verify: all files changed in Tasks 1–4.
- Verify unchanged: `resume/`, `web/src/content/work/`, `web/src/content/interests/`, and deployment scripts.

**Interfaces:**

- Consumes: the complete structured profile interface.
- Produces: a verified implementation with an empty repository profile and the first one-question interview prompt.

- [ ] **Step 1: Format all changed files and verify no diff errors**

Run:

```sh
pnpm format
git diff --check
```

Expected: Prettier completes successfully and `git diff --check` prints nothing.

- [ ] **Step 2: Confirm the public profile source is empty and scope boundaries are intact**

Run:

```sh
git diff main...HEAD -- resume web/src/content/work web/src/content/interests scripts/cloudflare-domain.mjs
rg -n "private|hidden|publishLater" web/src/data/profile
```

Expected:

- The scoped `git diff` prints nothing.
- The field-name search prints nothing. If a test description contains ordinary prose using one of these words, inspect it and ensure no corresponding schema field exists.

- [ ] **Step 3: Run the complete verification pipeline from the repository root**

Run:

```sh
pnpm verify
```

Expected:

- Formatting and lint checks pass.
- Script tests and all Vitest tests pass.
- Astro reports 0 errors, 0 warnings, and 0 hints.
- Docker builds and validates one-page `resume-zh.pdf` and `resume-en.pdf`.
- Astro builds the existing static routes.
- Playwright and axe report no failed tests in desktop and mobile Chromium projects.

- [ ] **Step 4: Confirm the worktree is clean and review the task commits**

Run:

```sh
git status --short
git log --oneline --max-count=5
```

Expected: clean status and four implementation commits corresponding to Tasks 1–4 after the plan/spec commits.

- [ ] **Step 5: Begin the interactive content interview without editing files**

Ask exactly one identity question:

> 你希望 Portfolio 公开显示的姓名是什么？请分别提供中文显示形式和英文或拼音显示形式。

Wait for the answer. Continue one topic per turn, draft Chinese and English together, and modify `profile.ts` only after the user explicitly approves that topic's public wording.
