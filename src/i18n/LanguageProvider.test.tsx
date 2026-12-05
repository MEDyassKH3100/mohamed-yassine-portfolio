import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageToggle } from "@/components/LanguageToggle";
import { LanguageProvider } from "./LanguageProvider";
import { useLanguage } from "./useLanguage";

function Probe() {
  const { lang, t } = useLanguage();
  return <p data-testid="probe">{`${lang}:${t.nav.about}`}</p>;
}

function setup() {
  render(
    <LanguageProvider>
      <LanguageToggle />
      <Probe />
    </LanguageProvider>,
  );
}

describe("LanguageProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("fr-FR");
  });

  afterEach(() => vi.restoreAllMocks());

  it("defaults to French and switches to English, persisting the choice", async () => {
    setup();
    expect(screen.getByTestId("probe")).toHaveTextContent("fr:À propos");

    await userEvent.click(screen.getByRole("button", { name: "Switch to English" }));

    expect(screen.getByTestId("probe")).toHaveTextContent("en:About");
    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem("lang")).toBe("en");
    expect(screen.getByRole("button", { name: "Passer en français" })).toHaveTextContent("FR");
  });

  it("restores the saved language on load", () => {
    window.localStorage.setItem("lang", "en");
    setup();
    expect(screen.getByTestId("probe")).toHaveTextContent("en:About");
  });

  it("follows an English browser when nothing is saved", () => {
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("en-GB");
    setup();
    expect(screen.getByTestId("probe")).toHaveTextContent("en:About");
  });

  it("ignores an invalid saved value", () => {
    window.localStorage.setItem("lang", "de");
    setup();
    expect(screen.getByTestId("probe")).toHaveTextContent("fr:À propos");
  });
});
