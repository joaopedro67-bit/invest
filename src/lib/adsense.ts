import { indexingEnabled } from "./seo";

export function adsensePublisher(site?: URL) {
  const publisher = import.meta.env.ADSENSE_PUBLISHER_ID?.trim();
  if (!publisher) return undefined;
  if (!/^ca-pub-\d{16}$/.test(publisher)) {
    throw new Error(
      "ADSENSE_PUBLISHER_ID deve usar ca-pub seguido de 16 dígitos.",
    );
  }
  if (import.meta.env.BASE_URL !== "/" || !indexingEnabled(site))
    return undefined;
  return publisher;
}
