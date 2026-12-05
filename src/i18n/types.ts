export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];

/** A piece of content available in every supported language. */
export type Localized = Record<Lang, string>;

export const DEFAULT_LANG: Lang = "fr";
export const LANG_STORAGE_KEY = "lang";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}
