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

  it("localizes the approved repository identity", () => {
    expect(getProfile("zh").identity).toEqual({
      displayName: "汪靖恒（Jimmy Wang）",
      headline: "专注于复杂 Web 应用与 AI 协作开发的前端工程师",
      summary:
        "前端工程师，专注于高质量 Web 应用，并通过 AI Coding 与 Agent 工作流提升工程效率。",
    });
    expect(getProfile("en").identity).toEqual({
      displayName: "Jimmy Wang",
      headline:
        "Frontend Engineer building complex web applications with AI-assisted development workflows",
      summary:
        "Frontend engineer building high-quality web applications and improving engineering efficiency through AI coding and agent workflows.",
    });
  });

  it("localizes the approved repository education in reverse chronology", () => {
    expect(getProfile("zh").education).toEqual([
      {
        id: "carnegie-mellon-university",
        startedAt: "2022-01",
        endedAt: "2023-05",
        url: "https://www.cmu.edu/",
        school: "卡内基梅隆大学",
        degree: "理学硕士",
        field: "电气与计算机工程",
      },
      {
        id: "university-of-california-santa-cruz",
        startedAt: "2017-09",
        endedAt: "2020-06",
        url: "https://www.ucsc.edu/",
        school: "加州大学圣克鲁兹分校",
        degree: "理学学士与文学学士",
        field: "计算机科学、网络与数字技术（双专业）",
      },
    ]);
    expect(getProfile("en").education).toEqual([
      {
        id: "carnegie-mellon-university",
        startedAt: "2022-01",
        endedAt: "2023-05",
        url: "https://www.cmu.edu/",
        school: "Carnegie Mellon University",
        degree: "Master of Science",
        field: "Electrical and Computer Engineering",
      },
      {
        id: "university-of-california-santa-cruz",
        startedAt: "2017-09",
        endedAt: "2020-06",
        url: "https://www.ucsc.edu/",
        school: "University of California, Santa Cruz",
        degree: "Bachelor of Science & Bachelor of Arts",
        field:
          "Computer Science and Network and Digital Technology (Double Major)",
      },
    ]);
  });

  it("localizes the approved web application skill group", () => {
    const items = [
      "React",
      "TypeScript",
      "Zod",
      "Ant Design",
      "Zustand",
      "TanStack Query",
      "React Router",
      "Chart.js",
    ];

    expect(
      getProfile("zh").skillGroups.find(
        ({ id }) => id === "web-application-engineering",
      ),
    ).toEqual({
      id: "web-application-engineering",
      title: "Web 应用工程",
      items,
    });
    expect(
      getProfile("en").skillGroups.find(
        ({ id }) => id === "web-application-engineering",
      ),
    ).toEqual({
      id: "web-application-engineering",
      title: "Web Application Engineering",
      items,
    });
  });

  it("localizes the approved product experience skill group", () => {
    const items = [
      "Responsive Design",
      "Mobile-first Design",
      "Accessibility",
      "Internationalization (i18n)",
      "A/B Testing",
      "Cross-browser Compatibility",
      "Web Performance",
    ];

    expect(
      getProfile("zh").skillGroups.find(
        ({ id }) => id === "product-experience-engineering",
      ),
    ).toEqual({
      id: "product-experience-engineering",
      title: "产品体验工程",
      items,
    });
    expect(
      getProfile("en").skillGroups.find(
        ({ id }) => id === "product-experience-engineering",
      ),
    ).toEqual({
      id: "product-experience-engineering",
      title: "Product Experience Engineering",
      items,
    });
  });

  it("localizes the approved AI-assisted engineering skill group", () => {
    const items = [
      "Codex",
      "Cursor",
      "Trae",
      "Specification-driven Development",
      "Task Decomposition",
      "Automated Testing & Verification",
      "AI-assisted Code Review",
      "Agent Development",
    ];

    expect(
      getProfile("zh").skillGroups.find(
        ({ id }) => id === "ai-assisted-engineering",
      ),
    ).toEqual({
      id: "ai-assisted-engineering",
      title: "AI 协作工程",
      items,
    });
    expect(
      getProfile("en").skillGroups.find(
        ({ id }) => id === "ai-assisted-engineering",
      ),
    ).toEqual({
      id: "ai-assisted-engineering",
      title: "AI-assisted Engineering",
      items,
    });
  });
});
