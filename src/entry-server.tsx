import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { routerFuture } from "./lib/router";

/** Renders a route to static HTML at build time (used by scripts/prerender.mjs). */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} future={routerFuture}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
