import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

import { interestSchema, workSchema } from "./content/schema";

const interests = defineCollection({
  loader: glob({
    base: "./src/content/interests",
    pattern: "**/*.{md,mdx}",
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ""),
  }),
  schema: interestSchema,
});

const work = defineCollection({
  loader: glob({
    base: "./src/content/work",
    pattern: "**/*.{md,mdx}",
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ""),
  }),
  schema: workSchema,
});

export const collections = { interests, work };
