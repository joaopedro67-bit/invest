import { track } from "./analytics";

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[data-store-action]");
  if (!link) return;
  if (link.dataset.storeAction === "checkout" && link.dataset.storeProduct)
    track("spreadsheet_checkout_click", { product: link.dataset.storeProduct });
  else if (link.dataset.storeAction === "produto" && link.dataset.storeProduct)
    track("spreadsheet_product_click", { product: link.dataset.storeProduct });
  document.dispatchEvent(
    new CustomEvent("simula:planilhas", {
      detail: {
        action: link.dataset.storeAction,
        product: link.dataset.storeProduct,
        ...(link.dataset.storePrice
          ? {
              value: Number(link.dataset.storePrice),
              currency:
                document.documentElement.lang === "en-US" ? "USD" : "BRL",
            }
          : {}),
      },
    }),
  );
});
