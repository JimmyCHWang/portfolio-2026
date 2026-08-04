import type { ProfileSource } from "./schema";

export const profileSource = {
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
  education: [
    {
      id: "carnegie-mellon-university",
      startedAt: "2022-01",
      endedAt: "2023-05",
      url: "https://www.cmu.edu/",
      zh: {
        school: "卡内基梅隆大学",
        degree: "理学硕士",
        field: "电气与计算机工程",
      },
      en: {
        school: "Carnegie Mellon University",
        degree: "Master of Science",
        field: "Electrical and Computer Engineering",
      },
    },
    {
      id: "university-of-california-santa-cruz",
      startedAt: "2017-09",
      endedAt: "2020-06",
      url: "https://www.ucsc.edu/",
      zh: {
        school: "加州大学圣克鲁兹分校",
        degree: "理学学士与文学学士",
        field: "计算机科学、网络与数字技术（双专业）",
      },
      en: {
        school: "University of California, Santa Cruz",
        degree: "Bachelor of Science & Bachelor of Arts",
        field:
          "Computer Science and Network and Digital Technology (Double Major)",
      },
    },
  ],
  skillGroups: [
    {
      id: "web-application-engineering",
      zh: {
        title: "Web 应用工程",
        items: [
          "React",
          "TypeScript",
          "Zod",
          "Ant Design",
          "Zustand",
          "TanStack Query",
          "React Router",
          "Chart.js",
        ],
      },
      en: {
        title: "Web Application Engineering",
        items: [
          "React",
          "TypeScript",
          "Zod",
          "Ant Design",
          "Zustand",
          "TanStack Query",
          "React Router",
          "Chart.js",
        ],
      },
    },
    {
      id: "product-experience-engineering",
      zh: {
        title: "产品体验工程",
        items: [
          "Responsive Design",
          "Mobile-first Design",
          "Accessibility",
          "Internationalization (i18n)",
          "A/B Testing",
          "Cross-browser Compatibility",
          "Web Performance",
        ],
      },
      en: {
        title: "Product Experience Engineering",
        items: [
          "Responsive Design",
          "Mobile-first Design",
          "Accessibility",
          "Internationalization (i18n)",
          "A/B Testing",
          "Cross-browser Compatibility",
          "Web Performance",
        ],
      },
    },
    {
      id: "ai-assisted-engineering",
      zh: {
        title: "AI 协作工程",
        items: [
          "Codex",
          "Cursor",
          "Trae",
          "Specification-driven Development",
          "Task Decomposition",
          "Automated Testing & Verification",
          "AI-assisted Code Review",
          "Agent Development",
        ],
      },
      en: {
        title: "AI-assisted Engineering",
        items: [
          "Codex",
          "Cursor",
          "Trae",
          "Specification-driven Development",
          "Task Decomposition",
          "Automated Testing & Verification",
          "AI-assisted Code Review",
          "Agent Development",
        ],
      },
    },
  ],
  achievements: [],
  links: [],
} satisfies ProfileSource;
