// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "./entry-server";

describe("prerender (entry-server)", () => {
  it("renders the home page to static HTML with real content", () => {
    const html = render("/");
    expect(html).toContain("Mohamed Yassine");
    expect(html).toContain('id="contact"');
    expect(html).toContain("MSAware");
  });

  it("renders the 404 page for unknown routes", () => {
    expect(render("/does-not-exist")).toContain("404");
  });
});
