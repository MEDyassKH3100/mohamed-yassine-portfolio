import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useContactForm } from "./useContactForm";

function fill(result: { current: ReturnType<typeof useContactForm> }) {
  act(() => {
    result.current.setField("name", "Ada Lovelace");
    result.current.setField("email", "ada@example.com");
    result.current.setField("message", "Bonjour, parlons d'un projet.");
  });
}

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

describe("useContactForm", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);
  });

  it("validates locally and does not call the API when fields are invalid", async () => {
    const { result } = renderHook(() => useContactForm());
    let outcome;
    await act(async () => {
      outcome = await result.current.submit();
    });
    expect(outcome).toMatchObject({ success: false });
    expect(Object.keys(result.current.errors).sort()).toEqual(["email", "message", "name"]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("clears a field error as soon as the field is edited", async () => {
    const { result } = renderHook(() => useContactForm());
    await act(async () => {
      await result.current.submit();
    });
    act(() => result.current.setField("name", "Ada"));
    expect(result.current.errors.name).toBeUndefined();
    expect(result.current.errors.email).toBeDefined();
  });

  it("posts the validated payload and resets the form on success", async () => {
    const { result } = renderHook(() => useContactForm());
    fill(result);
    let outcome;
    await act(async () => {
      outcome = await result.current.submit();
    });

    expect(outcome).toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Bonjour, parlons d'un projet.",
      website: "",
    });
    expect(result.current.values.name).toBe("");
    expect(result.current.isSubmitting).toBe(false);
  });

  it("surfaces server-side field errors and message", async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({ error: "Données invalides.", fieldErrors: { email: "Adresse email invalide." } }, 422),
    );
    const { result } = renderHook(() => useContactForm());
    fill(result);
    let outcome;
    await act(async () => {
      outcome = await result.current.submit();
    });
    expect(outcome).toEqual({ success: false, message: "Données invalides." });
    expect(result.current.errors.email).toBe("Adresse email invalide.");
    expect(result.current.values.name).toBe("Ada Lovelace"); // input kept for retry
  });

  it("falls back to a generic message when the error body is not JSON", async () => {
    fetchMock.mockResolvedValue(new Response("Bad gateway", { status: 502 }));
    const { result } = renderHook(() => useContactForm());
    fill(result);
    let outcome;
    await act(async () => {
      outcome = await result.current.submit();
    });
    expect(outcome).toEqual({ success: false, message: "L'envoi a échoué." });
  });

  it("reports network failures", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    const { result } = renderHook(() => useContactForm());
    fill(result);
    let outcome;
    await act(async () => {
      outcome = await result.current.submit();
    });
    expect(outcome).toMatchObject({ success: false, message: expect.stringContaining("serveur") });
    expect(result.current.isSubmitting).toBe(false);
  });
});
