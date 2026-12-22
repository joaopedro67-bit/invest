const id = import.meta.env.GA_MEASUREMENT_ID as string;
const valid = /^G-[A-Z0-9]+$/.test(id);
const consentKey = "sep:analytics:v1";
const target = window as Window & { dataLayer?: unknown[] };
let enabled = false;
let loaded = false;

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
  if (!valid) return;
  enabled = allowed;
  Reflect.set(window, "ga-disable-" + id, !allowed);
  if (!allowed || loaded) return;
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
    page_referrer: location.origin + "/",
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.referrerPolicy = "no-referrer";
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(tag);
}

export function track(
  name:
    "simulation_complete" | "simulation_share" | "spreadsheet_checkout_click",
  detail?: { method: "copy_link" | "whatsapp" } | { product: string },
) {
  if (!enabled || !hasAnalyticsConsent()) return;
  gtag("event", name, { send_to: id, ...detail });
}

if (hasAnalyticsConsent()) applyConsent(true);
