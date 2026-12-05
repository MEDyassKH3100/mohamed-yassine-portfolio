// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST, isRateLimited, resetRateLimit } from "./contact";

const valid = { name: "Ada Lovelace", email: "Ada@Example.com", message: "Bonjour, parlons d'un projet." };
const env = {
  EMAILJS_SERVICE_ID: "service_test",
  EMAILJS_TEMPLATE_ID: "template_test",
  EMAILJS_PUBLIC_KEY: "public_test",
  EMAILJS_PRIVATE_KEY: "private_test",
};

function request(body: unknown, ip = "203.0.113.1"): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    resetRateLimit();
    for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
    fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends the message to EmailJS with the server-side private key", async () => {
    const res = await POST(request(valid));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.emailjs.com/api/v1.0/email/send");
    const sent = JSON.parse(init.body);
    expect(sent).toMatchObject({
      service_id: "service_test",
      template_id: "template_test",
      user_id: "public_test",
      accessToken: "private_test",
      template_params: { name: "Ada Lovelace", email: "Ada@Example.com" },
    });
    // md5("ada@example.com") — Gravatar hash uses the lower-cased address
    expect(sent.template_params.emailHash).toBe("3e3417d7ef77d5932a6734b916515ed5");
  });

  it("returns 400 for a non-JSON body", async () => {
    const res = await POST(request("not json"));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 422 with field errors for invalid input", async () => {
    const res = await POST(request({ name: "A", email: "bad", message: "court" }));
    expect(res.status).toBe(422);
    const body = (await res.json()) as { error: string; fieldErrors: Record<string, string> };
    expect(body).toEqual({
      error: "invalid_data",
      fieldErrors: { name: "name_min", email: "email_invalid", message: "message_min" },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("pretends success but sends nothing when the honeypot is filled", async () => {
    const res = await POST(request({ ...valid, website: "spam.example" }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rate-limits a client after 3 messages", async () => {
    for (let i = 0; i < 3; i++) expect((await POST(request(valid))).status).toBe(200);
    const res = await POST(request(valid));
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ error: "rate_limited" });
    // another client is not affected
    expect((await POST(request(valid, "198.51.100.7"))).status).toBe(200);
  });

  it("returns 500 when EmailJS is not configured", async () => {
    vi.stubEnv("EMAILJS_PRIVATE_KEY", "");
    const res = await POST(request(valid));
    expect(res.status).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 502 when EmailJS rejects the request", async () => {
    fetchMock.mockResolvedValue(new Response("Forbidden", { status: 403 }));
    expect((await POST(request(valid))).status).toBe(502);
  });

  it("returns 502 when EmailJS is unreachable", async () => {
    fetchMock.mockRejectedValue(new Error("network down"));
    expect((await POST(request(valid))).status).toBe(502);
  });
});

describe("isRateLimited", () => {
  beforeEach(() => resetRateLimit());

  it("forgets hits older than the 10-minute window", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 3; i++) expect(isRateLimited("ip", t0)).toBe(false);
    expect(isRateLimited("ip", t0 + 1000)).toBe(true);
    expect(isRateLimited("ip", t0 + 10 * 60 * 1000 + 1)).toBe(false);
  });
});
