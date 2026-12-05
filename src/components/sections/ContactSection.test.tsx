import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Toaster } from "@/components/ui/toaster";
import { ContactSection } from "./ContactSection";

function setup() {
  const user = userEvent.setup();
  render(
    <>
      <ContactSection />
      <Toaster />
    </>,
  );
  return user;
}

describe("ContactSection", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
  });

  it("shows accessible inline errors when submitted empty", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /envoyer le message/i }));

    const nameInput = screen.getByLabelText("Nom complet");
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(nameInput).toHaveAccessibleDescription(/au moins 2 caractères/);
    expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(3);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a valid message and confirms with a toast", async () => {
    const user = setup();
    await user.type(screen.getByLabelText("Nom complet"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Bonjour, parlons d'un projet.");
    await user.click(screen.getByRole("button", { name: /envoyer le message/i }));

    expect(await screen.findByText("Message envoyé !")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(screen.getByLabelText("Nom complet")).toHaveValue("");
  });

  it("keeps the honeypot out of the accessibility tree and tab order", () => {
    setup();
    const honeypot = document.getElementById("website");
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot?.closest("[aria-hidden='true']")).not.toBeNull();
  });
});
