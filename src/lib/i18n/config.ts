export const locales = ["rw", "en", "fr"] as const;
export type Locale = (typeof locales)[number];

/** Kinyarwanda is the default language (PRD FR-11.1). */
export const defaultLocale: Locale = "rw";

export const localeNames: Record<Locale, string> = {
  rw: "Kinyarwanda",
  en: "English",
  fr: "Français",
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Fill {placeholders} in a translated string. */
export function fmt(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}
