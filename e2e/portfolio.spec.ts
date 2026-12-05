import { expect, test } from "@playwright/test";

test.describe("Portfolio", () => {
  test("serves prerendered content with SEO metadata", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain("<title>Mohamed Yassine Khlaf | Junior Full Stack Engineer</title>");
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('"@type": "Person"');
    expect(html).toContain("MSAware"); // real content without JavaScript
    expect(html).toContain("DAFIA Mobile");
  });

  test("loads without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Mohamed Yassine");
    expect(errors).toEqual([]);
  });

  test("navigates to the contact section", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("button", { name: /menu/i }).click();
    await page.getByRole("button", { name: "Contact" }).or(page.getByRole("link", { name: "Contact" })).first().click();
    await expect(page.getByRole("heading", { name: "Envoyez-moi un message" })).toBeInViewport();
  });

  test("validates and sends the contact form", async ({ page }) => {
    let payload: unknown;
    await page.route("**/api/contact", async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await page.goto("/#contact");

    const form = page.getByRole("form", { name: "Formulaire de contact" });
    await form.getByRole("button", { name: /envoyer le message/i }).click();
    await expect(form.getByText("Adresse email invalide.")).toBeVisible();

    await form.getByLabel("Nom complet").fill("Ada Lovelace");
    await form.getByLabel("Email").fill("ada@example.com");
    await form.getByLabel("Message").fill("Bonjour, parlons d'un projet.");
    await form.getByRole("button", { name: /envoyer le message/i }).click();

    await expect(page.getByText("Message envoyé !", { exact: true })).toBeVisible();
    expect(payload).toMatchObject({ name: "Ada Lovelace", email: "ada@example.com" });
  });
});

test.describe("Language switch", () => {
  test("translates the page to English and remembers it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Switch to English" }).first().click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { name: "Featured Projects" })).toBeVisible();
    await expect(page.getByText("DAFIA Mobile").first()).toBeVisible();

    await page.reload();
    await expect(page.getByRole("heading", { name: "Send me a message" })).toBeAttached();
    await expect(page.getByRole("button", { name: "Passer en français" }).first()).toBeVisible();
  });
});
