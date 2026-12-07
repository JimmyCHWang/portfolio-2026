export const themeStorageKey = "portfolio-theme";
export const themeOptions = ["light", "dark"] as const;

export type Theme = (typeof themeOptions)[number];

export function parseTheme(
  value: string | null | undefined,
): Theme | undefined {
  return themeOptions.find((theme) => theme === value);
}
