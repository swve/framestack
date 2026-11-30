// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

// Listing pages read ?p= and ?type= per request and the home page shuffles
// on every request, so the site renders on the Worker. Pages stay on the
// Worker (not prerendered) so src/middleware.ts can answer /path/ with the
// same 308 Next.js sent.
export default defineConfig({
  site: "https://framestack.net",
  output: "server",
  adapter: cloudflare(),
  trailingSlash: "ignore",
  build: { format: "file" },
});
