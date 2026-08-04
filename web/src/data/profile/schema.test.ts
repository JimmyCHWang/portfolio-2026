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
  it("accepts the repository's bilingual public identity", () => {
    expect(profileSchema.parse(profileSource)).toEqual({
      identity: {
        zh: {
          displayName: "汪靖恒（Jimmy Wang）",
          headline: "专注于复杂 Web 应用与 AI 协作开发的前端工程师",
          summary:
            "前端工程师，专注于高质量 Web 应用，并通过 AI Coding 与 Agent 工作流提升工程效率。",
        },
        en: {
          displayName: "Jimmy Wang",
          headline:
            "Frontend Engineer building complex web applications with AI-assisted development workflows",
          summary:
            "Frontend engineer building high-quality web applications and improving engineering efficiency through AI coding and agent workflows.",
        },
      },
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
