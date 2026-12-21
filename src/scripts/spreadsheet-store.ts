document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[data-store-action]");
  if (!link) return;
  document.dispatchEvent(
    new CustomEvent("simula:planilhas", {
      detail: {
        action: link.dataset.storeAction,
        product: link.dataset.storeProduct,
      },
    }),
  );
});
