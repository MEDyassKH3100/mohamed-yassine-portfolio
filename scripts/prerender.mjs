/**
 * Build-time prerendering (SSG) for the single-page portfolio.
 *
 * 1. `vite build`                      → client bundle + dist/index.html (with <!--app-html-->)
 * 2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` → Node render function
 * 3. this script                       → injects the rendered HTML into dist/index.html
 *
 * Crawlers and link previews then get real content instead of an empty <div id="root">,
 * and the client hydrates it (see src/main.tsx).
 */
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = path.join(root, "dist/index.html");
const serverEntry = path.join(root, "dist-ssr/entry-server.js");
const PLACEHOLDER = "<!--app-html-->";

const template = await readFile(templatePath, "utf8");
if (!template.includes(PLACEHOLDER)) {
  throw new Error(`Placeholder ${PLACEHOLDER} not found in dist/index.html`);
}

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render("/");

await writeFile(templatePath, template.replace(PLACEHOLDER, appHtml));
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });

console.log(`✓ prerendered / (${(appHtml.length / 1024).toFixed(1)} kB of HTML)`);
