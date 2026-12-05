import { createContext } from "react";
import type { Dictionary } from "./translations";
import { translations } from "./translations";
import { DEFAULT_LANG, type Lang } from "./types";

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** UI strings for the active language. */
  t: Dictionary;
}

// The default value lets components render outside the provider (unit tests).
export const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: translations[DEFAULT_LANG],
});
