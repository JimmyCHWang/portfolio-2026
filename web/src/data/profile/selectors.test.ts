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
