import { createSearchIndex, searchCatalog } from "../lib/catalog-search";

const english = document.documentElement.lang === "en-US";
const page = document.querySelector("[data-catalog-search]");

if (page) {
  const form = page.querySelector("form")!;
  const input = form.querySelector<HTMLInputElement>("[data-search-query]")!;
  const status = page.querySelector("[data-search-status]")!;
  const empty = page.querySelector<HTMLElement>("[data-search-empty]")!;
  const results = page.querySelector("[data-search-results]")!;
  const clear = form.querySelector<HTMLButtonElement>("[data-search-clear]")!;
  const kind = form.querySelector<HTMLSelectElement>("[data-search-kind]");
  const category = form.querySelector<HTMLSelectElement>(
    "[data-search-category]",
  );
  const level = form.querySelector<HTMLSelectElement>("[data-search-level]");
  const cards = Array.from(
    results.querySelectorAll<HTMLLIElement>("[data-search-item]"),
  );
  const index = createSearchIndex(
    cards.map((card) => ({
      card,
      title: card.querySelector("h3")!.textContent.trim(),
      description:
        card.querySelector("[data-card-description]")?.textContent.trim() ?? "",
      terms: card.dataset.terms ?? "",
      kind: card.dataset.kind ?? "",
      category: card.dataset.category,
      level: card.dataset.level,
    })),
  );

  function updateResults() {
    const matches = searchCatalog(index, input.value, {
      kind: kind?.value,
      category: category?.value,
      level: level?.value,
    });
    const shown = new Set(matches.map(({ card }) => card));
    for (const card of cards)
      if (card.hidden === shown.has(card)) card.hidden = !card.hidden;
    let cursor = results.firstElementChild;
    for (const { card } of matches) {
      if (cursor !== card) results.insertBefore(card, cursor);
      cursor = card.nextElementSibling;
    }

    const count = matches.length;
    const message = english
      ? count === 1
        ? "1 result"
        : `${count} results`
      : count === 1
        ? "1 resultado"
        : `${count} resultados`;
    if (status.textContent !== message) status.textContent = message;
    empty.hidden = count > 0;
    clear.disabled = !(
      input.value ||
      kind?.value ||
      category?.value ||
      level?.value
    );
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateResults();
  });
  form.addEventListener("change", updateResults);
  input.addEventListener("input", updateResults);
  clear.addEventListener("click", () => {
    form.reset();
    input.focus();
    updateResults();
  });
  function applyHeaderQuery() {
    const query = new URLSearchParams(location.hash.slice(1)).get("q");
    if (query === null) return;
    form.reset();
    input.value = query.slice(0, 100);
    updateResults();
    history.replaceState(null, "", location.pathname + location.search);
    input.focus();
  }
  window.addEventListener("hashchange", applyHeaderQuery);
  window.addEventListener("pageshow", updateResults);
  form.hidden = false;
  applyHeaderQuery();
  updateResults();
}
