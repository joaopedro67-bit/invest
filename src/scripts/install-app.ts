import { track } from "./analytics";

type InstallPrompt = Event & { prompt: () => Promise<unknown> };
const instructions =
  document.querySelector<HTMLDetailsElement>("[data-install-app]");
const install = instructions?.querySelector<HTMLButtonElement>(
  "[data-native-install]",
);
const update = document.querySelector<HTMLElement>("[data-app-update]");
let prompt: InstallPrompt | undefined;
const appDisplay = matchMedia("(display-mode: standalone)");

function syncDisplay() {
  if (instructions)
    instructions.hidden =
      appDisplay.matches || Reflect.get(navigator, "standalone") === true;
}
syncDisplay();
appDisplay.addEventListener("change", syncDisplay);
if (install) {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    prompt = event as InstallPrompt;
    install.hidden = false;
  });
  install.addEventListener("click", async () => {
    const next = prompt;
    if (!next) return;
    prompt = undefined;
    install.hidden = true;
    try {
      await next.prompt();
    } catch {
      // The browser menu remains available.
    }
  });
  window.addEventListener("appinstalled", () => {
    if (instructions) instructions.hidden = true;
    if (document.documentElement.lang === "es") track("pwa_install");
  });
}

if (
  window.self === window.top &&
  import.meta.env.PROD &&
  "serviceWorker" in navigator
) {
  async function register() {
    try {
      const registration = await navigator.serviceWorker.register(
        import.meta.env.BASE_URL + "sw.js",
        { updateViaCache: "none" },
      );
      const showWaiting = (candidate = registration.waiting) => {
        if (
          update &&
          candidate?.state === "installed" &&
          navigator.serviceWorker.controller
        )
          update.hidden = false;
      };
      const watchUpdate = () => {
        const worker = registration.installing;
        if (worker)
          worker.addEventListener("statechange", () => showWaiting(worker));
      };
      registration.addEventListener("updatefound", watchUpdate);
      watchUpdate();
      showWaiting();
      window.addEventListener("pageshow", (event) => {
        if (event.persisted) void registration.update().catch(() => {});
      });
    } catch {
      // Online features remain available if offline setup fails.
    }
  }
  if (document.readyState === "complete") void register();
  else window.addEventListener("load", () => void register(), { once: true });
}
