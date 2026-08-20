export type Locale = "zh" | "en";

export type ProjectCollection = "work" | "interests";

export interface TranslationEntry {
  collection: ProjectCollection;
  locale: Locale;
  translationKey: string;
  slug: string;
}

const messages = {
  zh: {
    siteName: "Portfolio",
    footer: "内容将持续更新。",
    skipToContent: "跳到主要内容",
    navigation: {
      home: "首页",
      experience: "职业经历",
      work: "职业项目",
      interests: "个人兴趣",
      education: "学校教育",
      skills: "技能与成就",
      contact: "联系",
      resume: "简历",
      menu: "打开导航",
      closeMenu: "关闭导航",
    },
    actions: {
      viewAll: "查看全部",
      switchLanguage: "Switch to English",
      changeTheme: "切换主题",
      resumeZh: "中文简历",
      resumeEn: "English resume",
      backToList: "返回列表",
      readMore: "查看详情",
    },
    theme: {
      system: "跟随系统",
      light: "浅色",
      dark: "深色",
    },
    home: {
      eyebrow: "个人 Portfolio",
      title: "内容正在整理中",
      summary:
        "这是一个用于逐步展示职业项目、个人兴趣、教育经历与技能成就的双语作品集。",
      experience: "职业经历",
      work: "精选职业项目",
      interests: "精选个人兴趣",
      education: "学校教育",
      skills: "技能与成就",
      contact: "联系与外部链接",
    },
    profile: {
      present: "至今",
      skillGroups: "技能",
      achievements: "成就",
    },
    empty: {
      experience: "职业经历将在后续补充。",
      work: "职业项目内容将在完成脱敏后逐步添加。",
      interests: "个人兴趣项目将在后续逐步添加。",
      education: "教育经历将在后续补充。",
      skills: "技能与成就将在后续补充。",
      contact: "联系方式将在确认公开范围后补充。",
    },
    pages: {
      workTitle: "职业项目",
      workDescription: "公司项目与职业案例。",
      interestsTitle: "个人兴趣",
      interestsDescription: "个人网站、麻将工具与 Puzzle Hunt 等兴趣项目。",
      interestCategories: {
        mahjong: "麻将",
        "puzzle-hunt": "Puzzle Hunt",
      },
      notFoundTitle: "页面未找到",
      notFoundDescription: "你访问的页面不存在或尚未发布。",
      backHome: "返回首页",
    },
    project: {
      organization: "组织",
      role: "职责",
      confidential: "部分信息因保密要求已省略",
      links: "外部链接",
    },
  },
  en: {
    siteName: "Portfolio",
    footer: "Content will be added over time.",
    skipToContent: "Skip to main content",
    navigation: {
      home: "Home",
      experience: "Professional experience",
      work: "Work",
      interests: "Interests",
      education: "Education",
      skills: "Skills & achievements",
      contact: "Contact",
      resume: "Resume",
      menu: "Open navigation",
      closeMenu: "Close navigation",
    },
    actions: {
      viewAll: "View all",
      switchLanguage: "切换到中文",
      changeTheme: "Change theme",
      resumeZh: "中文简历",
      resumeEn: "English resume",
      backToList: "Back to list",
      readMore: "Read more",
    },
    theme: {
      system: "System",
      light: "Light",
      dark: "Dark",
    },
    home: {
      eyebrow: "Personal portfolio",
      title: "Content is being prepared",
      summary:
        "A bilingual portfolio foundation for professional work, personal interests, education, skills, and achievements.",
      experience: "Professional experience",
      work: "Featured work",
      interests: "Featured interests",
      education: "Education",
      skills: "Skills & achievements",
      contact: "Contact & external links",
    },
    profile: {
      present: "Present",
      skillGroups: "Skills",
      achievements: "Achievements",
    },
    empty: {
      experience: "Professional experience will be added later.",
      work: "Professional case studies will be added after review and anonymization.",
      interests: "Personal interest projects will be added over time.",
      education: "Education details will be added later.",
      skills: "Skills and achievements will be added later.",
      contact:
        "Contact details will be added after their public scope is confirmed.",
    },
    pages: {
      workTitle: "Professional work",
      workDescription: "Company projects and professional case studies.",
      interestsTitle: "Personal interests",
      interestsDescription:
        "Personal websites, mahjong tools, Puzzle Hunt, and other projects.",
      interestCategories: {
        mahjong: "Mahjong",
        "puzzle-hunt": "Puzzle Hunt",
      },
      notFoundTitle: "Page not found",
      notFoundDescription:
        "The page does not exist or has not been published yet.",
      backHome: "Back home",
    },
    project: {
      organization: "Organization",
      role: "Role",
      confidential: "Some details are omitted for confidentiality",
      links: "External links",
    },
  },
} as const;

export type Messages = (typeof messages)[Locale];

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

export function getLocaleFromUrl(url: URL): Locale {
  return url.pathname === "/en" || url.pathname.startsWith("/en/")
    ? "en"
    : "zh";
}

function normalizeBasePath(path: string): string {
  const withoutEnglishPrefix = path.replace(/^\/en(?=\/|$)/, "");
  const withLeadingSlash = withoutEnglishPrefix.startsWith("/")
    ? withoutEnglishPrefix
    : `/${withoutEnglishPrefix}`;

  if (withLeadingSlash === "/" || withLeadingSlash === "") {
    return "/";
  }

  return `${withLeadingSlash.replace(/\/+$/, "")}/`;
}

export function getLocalizedPath(locale: Locale, path: string): string {
  const basePath = normalizeBasePath(path);

  if (locale === "zh") {
    return basePath;
  }

  return basePath === "/" ? "/en/" : `/en${basePath}`;
}

export function getAlternateLocalePath(
  pathname: string,
  targetLocale: Locale,
  entries: readonly TranslationEntry[],
): string {
  const basePath = normalizeBasePath(pathname);
  const segments = basePath.split("/").filter(Boolean);
  const collection = segments[0] as ProjectCollection | undefined;
  const slug = segments[1];

  if ((collection === "work" || collection === "interests") && slug) {
    const currentEntry = entries.find(
      (entry) => entry.collection === collection && entry.slug === slug,
    );
    const translatedEntry = currentEntry
      ? entries.find(
          (entry) =>
            entry.collection === collection &&
            entry.translationKey === currentEntry.translationKey &&
            entry.locale === targetLocale,
        )
      : undefined;

    return translatedEntry
      ? getLocalizedPath(
          targetLocale,
          `/${collection}/${translatedEntry.slug}/`,
        )
      : getLocalizedPath(targetLocale, `/${collection}/`);
  }

  return getLocalizedPath(targetLocale, basePath);
}
