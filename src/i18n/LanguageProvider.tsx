import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "./context";
import { translations } from "./translations";
import { DEFAULT_LANG, LANG_STORAGE_KEY, isLang, type Lang } from "./types";

/** Saved choice first, then the browser language; French otherwise. */
function detectLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }
  return window.navigator.language?.toLowerCase().startsWith("en") ? "en" : DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start with the prerendered language so hydration matches the static HTML,
  // then switch to the visitor's language once mounted.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    setLangState(detectLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translations[lang].meta.description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore: the choice simply won't persist.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
