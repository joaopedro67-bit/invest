import { env } from "node:process";
import { defineConfig } from "astro/config";

const productionWorker =
  env.WORKERS_CI === "1" && env.WORKERS_CI_BRANCH === "main";
const site =
  env.PAGES_ORIGIN ||
  (productionWorker ? "https://simulaepoupa.com" : undefined);
const indexable = env.PAGES_INDEXABLE ?? (productionWorker ? "true" : "false");

export default defineConfig({
  output: "static",
  site,
  base: env.PAGES_BASE_PATH || "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  vite: {
    define: {
      "import.meta.env.PAGES_INDEXABLE": JSON.stringify(indexable),
    },
  },
});
