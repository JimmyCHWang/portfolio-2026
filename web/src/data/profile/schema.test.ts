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

const bilingualExperience = {
  id: "example-experience",
  startedAt: "2022-06",
  endedAt: "2024-05",
  url: "https://example.com/careers",
  zh: {
    organization: "示例公司",
    role: "示例职位",
    summary: "仅用于测试的工作职责。",
  },
  en: {
    organization: "Example Company",
    role: "Example Role",
    summary: "Responsibilities used only for tests.",
  },
};

const completeFixture = {
  identity: bilingualIdentity,
  experience: [bilingualExperience],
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
  it("accepts the repository's public profile", () => {
    expect(profileSchema.safeParse(profileSource).success).toBe(true);
  });

  it("accepts a complete bilingual fixture", () => {
    expect(profileSchema.safeParse(completeFixture).success).toBe(true);
  });

  it("defaults omitted experience to an empty array", () => {
    const { identity, education, skillGroups, achievements, links } =
      completeFixture;
    const withoutExperience = {
      identity,
      education,
      skillGroups,
      achievements,
      links,
    };

    expect(profileSchema.parse(withoutExperience).experience).toEqual([]);
  });

  it("rejects experience without both locales", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      experience: [
        {
          ...bilingualExperience,
          en: undefined,
        },
      ],
    });

    expect(result.success).toBe(false);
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

  it.each(["2022-00", "2022-13", "22-01", "2022-1"])(
    "rejects invalid experience year-month value %s",
    (startedAt) => {
      const result = profileSchema.safeParse({
        ...completeFixture,
        experience: [{ ...bilingualExperience, startedAt }],
      });

      expect(result.success).toBe(false);
    },
  );

  it("rejects experience that ends before it starts", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      experience: [
        {
          ...bilingualExperience,
          startedAt: "2024-06",
          endedAt: "2024-05",
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("accepts adjacent experience records that share a boundary month", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      experience: [
        bilingualExperience,
        {
          ...bilingualExperience,
          id: "next-experience",
          startedAt: "2024-05",
          endedAt: "2024-09",
        },
      ],
    });

    expect(result.success).toBe(true);
  });

  it("rejects duplicate experience IDs", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      experience: [bilingualExperience, { ...bilingualExperience }],
    });

    expect(result.success).toBe(false);
  });

  it("rejects a non-HTTPS employer URL", () => {
    const result = profileSchema.safeParse({
      ...completeFixture,
      experience: [{ ...bilingualExperience, url: "http://example.com" }],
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
