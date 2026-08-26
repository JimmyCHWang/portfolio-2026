import type { ProfileSource } from "./schema";

export const profileSource = {
  identity: {
    zh: {
      displayName: "汪靖恒（Jimmy Wang）",
      headline: "专注复杂 Web 应用与工程效率的前端产品工程师",
      summary:
        "以 React 与 TypeScript 交付 Web 和跨端产品，并将 AI Coding 与 Agent 工作流融入需求拆分、实现、测试和代码审查。",
    },
    en: {
      displayName: "Jimmy Wang",
      headline:
        "Frontend product engineer focused on complex web applications and engineering efficiency",
      summary:
        "Delivering web and cross-platform products with React and TypeScript, using AI coding and agent workflows across specification, implementation, testing, and review.",
    },
  },
  experience: [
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
    },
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
    },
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
    },
  ],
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
          "Material UI",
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
          "Material UI",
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
  links: [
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
  ],
} satisfies ProfileSource;
