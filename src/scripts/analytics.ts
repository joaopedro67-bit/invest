const id = import.meta.env.GA_MEASUREMENT_ID as string;
const valid = /^G-[A-Z0-9]+$/.test(id);
const consentKey = "sep:analytics:v1";
const target = window as Window & { dataLayer?: unknown[] };
let enabled = false;
let loaded = false;
let pageViewed = false;

const gtag: (...args: unknown[]) => void = function () {
  const layer = (target.dataLayer ??= []);
  layer.push(arguments);
};

export function setAnalyticsConsent(allowed: boolean) {
  if (!valid) return;
  localStorage.setItem(consentKey, allowed ? "yes" : "no");
  applyConsent(allowed);
}

export function hasAnalyticsConsent() {
  try {
    return valid && localStorage.getItem(consentKey) === "yes";
  } catch {
    return false;
  }
}

function applyConsent(allowed: boolean) {
  if (!valid || document.querySelector("[data-private-finances]")) return;
  enabled = allowed;
  Reflect.set(window, "ga-disable-" + id, !allowed);
  if (!allowed) return;
  if (!loaded) loadTag();
  if (!pageViewed) {
    pageViewed = true;
    track("page_view");
  }
}

function loadTag() {
  loaded = true;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    // Keep attribution without sending referring paths, queries or fragments.
    page_referrer: /^https?:\/\//i.test(document.referrer)
      ? new URL(document.referrer).origin + "/"
      : "",
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.referrerPolicy = "no-referrer";
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(tag);
}

export function track(
  name:
    | "page_view"
    | "pwa_install"
    | "calculator_use"
    | "simulation_complete"
    | "simulation_share"
    | "click_whatsapp"
    | "file_download"
    | "spreadsheet_product_click"
    | "spreadsheet_checkout_click",
  detail?:
    | { method: "copy_link" | "whatsapp" }
    | { placement: string; service: string }
    | { product: string }
    | { file_extension: "csv" | "png" | "pdf" | "json" | "other" },
) {
  if (!enabled || !hasAnalyticsConsent()) return;
  gtag("event", name, {
    send_to: id,
    page_location: location.origin + location.pathname,
    ...detail,
  });
}

if (hasAnalyticsConsent()) applyConsent(true);

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[download]");
  if (!event.isTrusted || !link || link.origin !== location.origin) return;
  const extension = new URL(link.href).pathname.split(".").at(-1);
  track("file_download", {
    file_extension:
      extension === "csv" ||
      extension === "pdf" ||
      extension === "png" ||
      extension === "json"
        ? extension
        : "other",
  });
});
