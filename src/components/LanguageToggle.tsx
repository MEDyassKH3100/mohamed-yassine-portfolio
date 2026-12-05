import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";

/** FR/EN switch styled like ThemeToggle; shows the language you will switch to. */
export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const next = lang === "fr" ? "en" : "fr";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setLang(next)}
      className="rounded-full text-xs font-bold tracking-wide"
      aria-label={t.toggles.language}
      lang={next}
    >
      {next.toUpperCase()}
    </Button>
  );
}
