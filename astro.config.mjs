import { env } from "node:process";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: env.PAGES_ORIGIN || undefined,
  base: env.PAGES_BASE_PATH || "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
