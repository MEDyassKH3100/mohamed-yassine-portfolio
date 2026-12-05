import { createHash } from "node:crypto";
import { contactSchema, toFieldErrors } from "../src/lib/contact-schema";

/**
 * POST /api/contact — Vercel serverless function (Web standard signature).
 *
 * Validates the payload with the shared zod schema, applies a honeypot and a
 * best-effort per-IP rate limit, then forwards the message to EmailJS using
 * the server-only private key (never shipped to the browser).
 */

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

// In-memory store: survives only while the function instance is warm.
// Good enough to stop naive spam on a portfolio; use Upstash/KV for strict limits.
const hits = new Map<string, number[]>();

export function isRateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export function resetRateLimit(): void {
  hits.clear();
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Requête invalide." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error);
    // A filled honeypot means a bot: pretend success, send nothing.
    if (fieldErrors.website) return json({ ok: true }, 200);
    return json({ error: "Données invalides.", fieldErrors }, 422);
  }

  if (isRateLimited(clientIp(request))) {
    return json({ error: "Trop de messages envoyés. Réessayez dans quelques minutes." }, 429);
  }

  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } =
    process.env;
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_PRIVATE_KEY) {
    console.error("[api/contact] Missing EmailJS environment variables");
    return json({ error: "Service d'envoi indisponible." }, 500);
  }

  const { name, email, message } = parsed.data;
  const time = new Date().toLocaleString("fr-FR", {
    timeZone: "Africa/Tunis",
    dateStyle: "full",
    timeStyle: "short",
  });
  // Gravatar key used by the EmailJS template.
  const emailHash = createHash("md5").update(email.toLowerCase()).digest("hex");

  try {
    const upstream = await fetch(EMAILJS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY,
        template_params: { name, email, message, time, emailHash },
      }),
    });

    if (!upstream.ok) {
      console.error("[api/contact] EmailJS error", upstream.status, await upstream.text());
      return json({ error: "L'envoi a échoué. Réessayez plus tard." }, 502);
    }
  } catch (error) {
    console.error("[api/contact] EmailJS unreachable", error);
    return json({ error: "L'envoi a échoué. Réessayez plus tard." }, 502);
  }

  return json({ ok: true }, 200);
}
