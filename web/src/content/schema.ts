import { z } from "astro/zod";

const projectLinkSchema = z.object({
  label: z.string().min(1),
  url: z.url(),
});

const projectSchema = z.object({
  locale: z.enum(["zh", "en"]),
  translationKey: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  startedAt: z.coerce.date(),
  endedAt: z.coerce.date().optional(),
  tags: z.array(z.string().min(1)).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(true),
  coverImage: z.string().optional(),
  links: z.array(projectLinkSchema).default([]),
});

export const interestCategorySchema = z.enum(["mahjong", "puzzle-hunt"]);

export const interestSchema = projectSchema.extend({
  category: interestCategorySchema,
});

export const workSchema = projectSchema.extend({
  organization: z.string().min(1).optional(),
  role: z.string().min(1).optional(),
  confidential: z.boolean().default(false),
});

export type InterestData = z.infer<typeof interestSchema>;
export type InterestCategory = z.infer<typeof interestCategorySchema>;
export type WorkData = z.infer<typeof workSchema>;
