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
  experience: [
    {
      id: "older-role",
      startedAt: "2019-01",
      endedAt: "2020-05",
      zh: { organization: "较早公司", role: "职位", summary: "职责" },
      en: {
        organization: "Older Company",
        role: "Role",
        summary: "Responsibilities",
      },
    },
    {
      id: "current-role",
      startedAt: "2024-08",
      zh: { organization: "当前公司", role: "职位", summary: "职责" },
      en: {
        organization: "Current Company",
        role: "Role",
        summary: "Responsibilities",
      },
    },
    {
      id: "newer-role",
      startedAt: "2020-06",
      endedAt: "2023-05",
      zh: { organization: "较新公司", role: "职位", summary: "职责" },
      en: {
        organization: "Newer Company",
        role: "Role",
        summary: "Responsibilities",
      },
    },
  ],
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
    expect(zh.experience[0].organization).toBe("当前公司");
    expect(en.experience[0].organization).toBe("Current Company");
    expect(zh.education[0].school).toBe("当前学校");
    expect(en.education[0].school).toBe("Current School");
  });

  it("sorts education and achievements without mutating source order", () => {
    const experienceOrder = fixture.experience?.map(({ id }) => id);
    const educationOrder = fixture.education?.map(({ id }) => id);
    const achievementOrder = fixture.achievements?.map(({ id }) => id);
    const localized = localizeProfile(fixture, "en");

    expect(localized.experience.map(({ id }) => id)).toEqual([
      "current-role",
      "newer-role",
      "older-role",
    ]);
    expect(localized.education.map(({ id }) => id)).toEqual([
      "current-school",
      "newer-school",
      "older-school",
    ]);
    expect(localized.achievements.map(({ id }) => id)).toEqual([
      "dated",
      "undated",
    ]);
    expect(fixture.experience?.map(({ id }) => id)).toEqual(experienceOrder);
    expect(fixture.education?.map(({ id }) => id)).toEqual(educationOrder);
    expect(fixture.achievements?.map(({ id }) => id)).toEqual(achievementOrder);
  });

  it("localizes the approved repository identity", () => {
    expect(getProfile("zh").identity).toEqual({
      displayName: "汪靖恒（Jimmy Wang）",
      headline: "专注复杂 Web 应用与工程效率的前端产品工程师",
      summary:
        "以 React 与 TypeScript 交付 Web 和跨端产品，并将 AI Coding 与 Agent 工作流融入需求拆分、实现、测试和代码审查。",
    });
    expect(getProfile("en").identity).toEqual({
      displayName: "Jimmy Wang",
      headline:
        "Frontend product engineer focused on complex web applications and engineering efficiency",
      summary:
        "Delivering web and cross-platform products with React and TypeScript, using AI coding and agent workflows across specification, implementation, testing, and review.",
    });
  });

  it("localizes the approved professional experience in reverse chronology", () => {
    expect(getProfile("zh").experience).toEqual([
      {
        id: "tiktok-bytedance",
        startedAt: "2024-09",
        endedAt: "2026-06",
        organization: "TikTok / 字节跳动",
        role: "前端工程师",
        summary:
          "负责电商机构与直播创作者业务的前端研发，参与核心功能交付与产品迭代，并持续改善响应式产品体验与工程质量。",
      },
      {
        id: "pci-energy-solutions",
        startedAt: "2024-05",
        endedAt: "2024-09",
        organization: "PCI Energy Solutions",
        role: "数据分析师",
        summary:
          "负责德州与加州电力市场相关业务的数据整合与分析，为电网企业的数据处理和业务分析提供支持。",
      },
      {
        id: "keybridge-technologies",
        startedAt: "2023-09",
        endedAt: "2024-05",
        organization: "KeyBridge Technologies",
        role: "全栈工程师",
        summary:
          "负责两款 Web 工具的全栈开发：在线教学平台中面向教师的表格式教案编辑器，以及基于网格与图块的地图编辑器，重点实现复杂编辑交互及端到端业务功能。",
      },
    ]);
    expect(getProfile("en").experience).toEqual([
      {
        id: "tiktok-bytedance",
        startedAt: "2024-09",
        endedAt: "2026-06",
        organization: "TikTok / ByteDance",
        role: "Frontend Engineer",
        summary:
          "Developed web applications for e-commerce agencies and livestream creators, delivering core product features while improving responsive user experiences and engineering quality.",
      },
      {
        id: "pci-energy-solutions",
        startedAt: "2024-05",
        endedAt: "2024-09",
        organization: "PCI Energy Solutions",
        role: "Data Analyst",
        summary:
          "Integrated and analyzed data for electricity-market projects in Texas and California, supporting data processing and business analysis for power-sector clients.",
      },
      {
        id: "keybridge-technologies",
        startedAt: "2023-09",
        endedAt: "2024-05",
        organization: "KeyBridge Technologies",
        role: "Full-stack Engineer",
        summary:
          "Worked on the full-stack development of two web-based tools: a spreadsheet-style lesson-plan editor for instructors on an online learning platform and a grid-based tile map editor, delivering complex editing interactions and end-to-end product functionality.",
      },
    ]);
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
      "Material UI",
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

  it("exposes the approved public contact links in both locales", () => {
    const links = [
      {
        id: "github",
        kind: "github",
        label: "GitHub",
        url: "https://github.com/JimmyCHWang",
      },
      {
        id: "linkedin",
        kind: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/jimmychwang/",
      },
      {
        id: "email",
        kind: "email",
        label: "Email",
        url: "mailto:work@jimmychwang.com",
      },
    ];

    expect(getProfile("zh").links).toEqual(links);
    expect(getProfile("en").links).toEqual(links);
  });
});
