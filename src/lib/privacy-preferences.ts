export type PrivacyPreference = "essential" | "optional";

const key = "sep:privacy:v1";
export const privacyEvent = "sep:privacy-changed";

export function getPrivacyPreference(): PrivacyPreference | undefined {
  try {
    const value = localStorage.getItem(key);
    return value === "essential" || value === "optional" ? value : undefined;
  } catch {
    return undefined;
  }
}

export function savePrivacyPreference(value: PrivacyPreference, base: string) {
  if (value === "essential") localStorage.removeItem("sep:recent:" + base);
  localStorage.setItem(key, value);
  window.dispatchEvent(new Event(privacyEvent));
}
