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

const experienceContentSchema = z.object({
  organization: trimmedText,
  role: trimmedText,
  summary: trimmedText,
});

const experienceSchema = z
  .object({
    id: idSchema,
    startedAt: yearMonthSchema,
    endedAt: yearMonthSchema.optional(),
    url: httpsUrlSchema.optional(),
    zh: experienceContentSchema,
    en: experienceContentSchema,
  })
  .refine(({ startedAt, endedAt }) => !endedAt || endedAt >= startedAt, {
    message: "endedAt cannot precede startedAt",
    path: ["endedAt"],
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
    experience: z.array(experienceSchema).default([]),
    education: z.array(educationSchema).default([]),
    skillGroups: z.array(skillGroupSchema).default([]),
    achievements: z.array(achievementSchema).default([]),
    links: z.array(publicLinkSchema).default([]),
  })
  .superRefine((profile, context) => {
    for (const section of [
      "experience",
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
