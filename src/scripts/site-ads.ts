export const adsConversionId = import.meta.env.ADS_CONVERSION_ID as string;
export const adsConfigured = /^AW-\d+$/.test(adsConversionId);
const consentKey = "sep:site-ads:v1";
let loaded = false;

export function hasSiteAdsConsent() {
  try {
    return adsConfigured && localStorage.getItem(consentKey) === "yes";
  } catch {
    return false;
  }
}

export function setSiteAdsConsent(allowed: boolean) {
  localStorage.setItem(consentKey, allowed ? "yes" : "no");
}

export function copyAdClickIds(source: URL, destination: URL) {
  for (const name of ["gclid", "gbraid", "wbraid"]) {
    const value = source.searchParams.get(name);
    if (value && /^[A-Za-z0-9_-]{1,256}$/.test(value)) {
      destination.searchParams.set(name, value);
    }
  }
}

export function loadContactConversionTag() {
  if (loaded || !hasSiteAdsConsent()) return;
  loaded = true;

  const target = window as Window & { dataLayer?: unknown[] };
  const gtag = function (..._args: unknown[]) {
    (target.dataLayer ??= []).push(arguments);
  };
  const existingTag = document.querySelector<HTMLScriptElement>(
    'script[src^="https://www.googletagmanager.com/gtag/js?"]',
  );
  if (!existingTag) {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
  }
  gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "denied",
  });

  const page = new URL(location.origin + location.pathname);
  copyAdClickIds(new URL(location.href), page);
  // The existing Ads action matches a page load for this URL.
  gtag("config", adsConversionId, {
    page_location: page.href,
    page_referrer: location.origin + "/",
    allow_ad_personalization_signals: false,
  });

  if (!existingTag) {
    const tag = document.createElement("script");
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + adsConversionId;
    document.head.append(tag);
  }
}
