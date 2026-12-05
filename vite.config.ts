import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import type { IncomingMessage } from "node:http";

/**
 * Dev-only: serve the Vercel function `api/contact.ts` from the Vite dev server,
 * so `npm run dev` works without the Vercel CLI. In production Vercel serves /api/*.
 */
function devApi(): Plugin {
  const readBody = (req: IncomingMessage) =>
    new Promise<string>((resolve, reject) => {
      let data = "";
      req.on("data", (chunk) => (data += chunk));
      req.on("end", () => resolve(data));
      req.on("error", reject);
    });

  return {
    name: "dev-api",
    apply: "serve",
    configureServer(server: ViteDevServer) {
      server.middlewares.use("/api/contact", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end();
          return;
        }
        const mod = await server.ssrLoadModule("/api/contact.ts");
        const request = new Request("http://localhost/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": "127.0.0.1" },
          body: await readBody(req),
        });
        const response: Response = await mod.POST(request);
        res.statusCode = response.status;
        res.setHeader("Content-Type", "application/json");
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Expose server-only variables (EMAILJS_*) to the dev API handler. Never prefixed VITE_.
  Object.assign(process.env, loadEnv(mode, process.cwd(), "EMAILJS_"));

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [react(), devApi()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
