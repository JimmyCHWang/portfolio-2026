import { getCollection } from "astro:content";

import type { Locale, TranslationEntry } from "./i18n";

function newestFirst<T extends { data: { startedAt: Date } }>(
  entries: T[],
): T[] {
  return entries.toSorted(
    (left, right) =>
      right.data.startedAt.getTime() - left.data.startedAt.getTime(),
  );
}

export async function getPublishedWork(locale: Locale) {
  return newestFirst(
    await getCollection(
      "work",
      ({ data }) => !data.draft && data.locale === locale,
    ),
  );
}

export async function getPublishedInterests(locale: Locale) {
  return newestFirst(
    await getCollection(
      "interests",
      ({ data }) => !data.draft && data.locale === locale,
    ),
  );
}

export async function getTranslationEntries(): Promise<TranslationEntry[]> {
  const [work, interests] = await Promise.all([
    getCollection("work", ({ data }) => !data.draft),
    getCollection("interests", ({ data }) => !data.draft),
  ]);

  return [
    ...work.map(({ data }) => ({
      collection: "work" as const,
      locale: data.locale,
      translationKey: data.translationKey,
      slug: data.slug,
    })),
    ...interests.map(({ data }) => ({
      collection: "interests" as const,
      locale: data.locale,
      translationKey: data.translationKey,
      slug: data.slug,
    })),
  ];
}
