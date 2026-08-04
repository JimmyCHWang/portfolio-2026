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
  education: [],
  skillGroups: [],
  achievements: [],
  links: [],
} satisfies ProfileSource;
