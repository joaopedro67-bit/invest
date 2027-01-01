import offline from "./src/offline.mjs";
import { env } from "node:process";
import { defineConfig } from "astro/config";

const productionWorker =
  env.WORKERS_CI === "1" && env.WORKERS_CI_BRANCH === "main";
const site =
  env.PAGES_ORIGIN ||
  (productionWorker ? "https://simulaepoupa.com" : undefined);
const indexable = env.PAGES_INDEXABLE ?? (productionWorker ? "true" : "false");
const publisher =
  env.ADSENSE_PUBLISHER_ID ??
  (productionWorker && site?.replace(/\/$/, "") === "https://simulaepoupa.com"
    ? "ca-pub-7117057813414509"
    : "");

export default defineConfig({
  output: "static",
  integrations: [offline],
  site,
  base: env.PAGES_BASE_PATH || "/",
  trailingSlash: "always",
  redirects: {
    "/mercado":
      (env.PAGES_BASE_PATH || "").replace(/\/$/, "") + "/centrais/economia/",
  },
  devToolbar: { enabled: false },
  vite: {
    define: {
      "import.meta.env.PAGES_INDEXABLE": JSON.stringify(indexable),
      "import.meta.env.ADSENSE_PUBLISHER_ID": JSON.stringify(publisher),
      "import.meta.env.GA_MEASUREMENT_ID": JSON.stringify(
        env.GA_MEASUREMENT_ID ??
          (indexable === "true" &&
          site?.replace(/\/$/, "") === "https://simulaepoupa.com"
            ? "G-5C88MTKLM0"
            : ""),
      ),
      "import.meta.env.ADS_CONVERSION_ID": JSON.stringify(
        env.ADS_CONVERSION_ID ??
          (indexable === "true" &&
          site?.replace(/\/$/, "") === "https://simulaepoupa.com"
            ? "AW-18662875578"
            : ""),
      ),
    },
  },
});
