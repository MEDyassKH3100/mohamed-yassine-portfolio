import { describe, expect, it } from "vitest";
import { contactSchema, toFieldErrors } from "./contact-schema";

const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "Bonjour, parlons d'un projet." };

describe("contactSchema", () => {
  it("accepts a valid payload and trims fields", () => {
    const result = contactSchema.parse({ ...valid, name: "  Ada Lovelace  " });
    expect(result).toEqual({ ...valid, website: "" });
  });

  it.each([
    ["name", { name: "A" }, "name_min"],
    ["name", { name: "x".repeat(101) }, "name_max"],
    ["email", { email: "not-an-email" }, "email_invalid"],
    ["message", { message: "court" }, "message_min"],
    ["message", { message: "x".repeat(2001) }, "message_max"],
  ] as const)("rejects an invalid %s", (field, override, expected) => {
    const result = contactSchema.safeParse({ ...valid, ...override });
    expect(result.success).toBe(false);
    if (!result.success) expect(toFieldErrors(result.error)[field]).toBe(expected);
  });

  it("rejects a filled honeypot", () => {
    const result = contactSchema.safeParse({ ...valid, website: "https://spam.example" });
    expect(result.success).toBe(false);
    if (!result.success) expect(toFieldErrors(result.error).website).toBe("honeypot");
  });
});
