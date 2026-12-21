import {
  createFavoriteStore,
  favoriteLimit,
  favoriteStorageKey,
  type FavoriteRead,
  type FavoriteWrite,
} from "../lib/favorites";

const english = document.documentElement.lang === "en-US";
const t = (pt: string, en: string) => (english ? en : pt);
const key = favoriteStorageKey(import.meta.env.BASE_URL);
const store = createFavoriteStore(() => window.localStorage, key);
const readMessage = {
  unavailable: t(
    "O navegador bloqueou o armazenamento dos favoritos.",
    "The browser blocked favorites storage.",
  ),
  invalid: t(
    "A lista de favoritos gravada neste navegador está ilegível.",
    "The favorites list stored in this browser could not be read.",
  ),
  unsupported: t(
    "A lista de favoritos usa uma versão incompatível com esta página.",
    "The stored favorites list uses an unsupported version.",
  ),
};
const writeMessage = {
  ...readMessage,
  limit: t(
    `A lista chegou a ${favoriteLimit} favoritos. Remova um item antes de salvar outro.`,
    `You reached the limit of ${favoriteLimit} favorites. Remove one before saving another.`,
  ),
  write: t(
    "Não foi possível gravar a alteração neste navegador.",
    "The change could not be saved in this browser.",
  ),
};
const controls = [
  ...document.querySelectorAll<HTMLElement>("[data-favorite-control]"),
].map((root) => ({
  root,
  id: root.dataset.favoriteControl!,
  button: root.querySelector<HTMLButtonElement>("[data-favorite-toggle]")!,
  feedback: root.querySelector<HTMLElement>("[data-favorite-feedback]")!,
}));

let pending = false;
let renderManager: ((snapshot: FavoriteRead) => void) | undefined;

function refresh() {
  const snapshot = store.read();
  for (const { root, id, button, feedback } of controls) {
    const saved = snapshot.state === "ready" && snapshot.ids.includes(id);
    button.querySelector("span")!.textContent = saved
      ? t("Remover dos favoritos", "Remove from favorites")
      : t("Salvar nos favoritos", "Save to favorites");
    button.toggleAttribute("data-saved", saved);
    button.setAttribute("aria-disabled", String(snapshot.state !== "ready"));
    feedback.textContent =
      snapshot.state === "ready" ? "" : readMessage[snapshot.state];
    root.hidden = false;
  }
  renderManager?.(snapshot);
}

async function commit(
  action: () => FavoriteWrite,
  feedback: HTMLElement,
  confirmation: string,
  after?: () => void,
) {
  if (pending) return;
  pending = true;
  let result: FavoriteWrite;
  try {
    // Serialize read-modify-write between tabs where the browser provides locks.
    result = navigator.locks
      ? await navigator.locks.request(key, action)
      : action();
  } catch {
    result = { ok: false, reason: "write" };
  } finally {
    pending = false;
  }
  if (result.ok) {
    refresh();
    feedback.textContent = confirmation;
    after?.();
  } else {
    feedback.textContent = writeMessage[result.reason];
  }
}

for (const { id, button, feedback } of controls) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-disabled") === "true") return;
    const save = !button.hasAttribute("data-saved");
    void commit(
      () => store.set(id, save),
      feedback,
      save
        ? t(
            "Favorito salvo neste navegador.",
            "Favorite saved in this browser.",
          )
        : t("Favorito removido.", "Favorite removed."),
    );
  });
}

const manager = document.querySelector<HTMLElement>("[data-favorite-manager]");
if (manager) {
  const heading = manager.querySelector("h1")!;
  const status = manager.querySelector<HTMLElement>("[data-favorite-status]")!;
  const empty = manager.querySelector<HTMLElement>("[data-favorite-empty]")!;
  const list = manager.querySelector<HTMLUListElement>("[data-favorite-list]")!;
  const clear = manager.querySelector<HTMLButtonElement>(
    "[data-favorite-clear]",
  )!;
  const feedback = manager.querySelector<HTMLElement>(
    "[data-favorite-feedback]",
  )!;
  const content = manager.querySelector<HTMLElement>(
    "[data-favorites-content]",
  )!;
  const catalog = manager.querySelector<HTMLTemplateElement>(
    "[data-favorite-catalog]",
  )!;
  const prototype = manager.querySelector<HTMLTemplateElement>(
    "[data-favorite-row]",
  )!;
  const metadata = new Map(
    [...catalog.content.querySelectorAll<HTMLAnchorElement>("a")].map(
      (link) => [
        link.dataset.favoriteId!,
        { title: link.textContent.trim(), href: link.getAttribute("href")! },
      ],
    ),
  );

  renderManager = (snapshot) => {
    const ids = snapshot.state === "ready" ? snapshot.ids : [];
    const active = document.activeElement;
    const focused = active?.closest<HTMLLIElement>("[data-favorite-id]");
    const rows = ids.map((id, index) => {
      const row = prototype.content.firstElementChild!.cloneNode(
        true,
      ) as HTMLLIElement;
      row.dataset.favoriteId = id;
      const page = metadata.get(id);
      const link = row.querySelector<HTMLAnchorElement>("a")!;
      const missing = row.querySelector<HTMLElement>(
        "[data-favorite-missing]",
      )!;
      const remove = row.querySelector<HTMLButtonElement>(
        "[data-favorite-remove]",
      )!;
      if (page) {
        link.querySelector("span")!.textContent = page.title;
        link.href = page.href;
      } else {
        link.hidden = true;
        missing.hidden = false;
        missing.textContent = `${t("Página indisponível", "Page unavailable")} · ${id.split(":")[1].replaceAll("-", " ")}`;
      }
      remove.setAttribute(
        "aria-label",
        `${t("Remover dos favoritos", "Remove from favorites")}: ${page?.title ?? missing.textContent}`,
      );
      remove.addEventListener("click", () => {
        void commit(
          () => store.set(id, false),
          feedback,
          t("Favorito removido.", "Favorite removed."),
          () => {
            const next = Math.min(index, list.children.length - 1);
            const neighbor = list.children[
              next
            ]?.querySelector<HTMLButtonElement>("[data-favorite-remove]");
            (neighbor ?? heading).focus();
          },
        );
      });
      return row;
    });

    list.replaceChildren(...rows);
    list.hidden = ids.length === 0;
    empty.hidden = snapshot.state !== "ready" || ids.length > 0;
    clear.hidden =
      snapshot.state === "unavailable" ||
      (snapshot.state === "ready" && ids.length === 0);
    status.textContent =
      snapshot.state === "ready" ? "" : readMessage[snapshot.state];
    content.hidden = false;
    if (focused) {
      const current = rows.find(
        (row) => row.dataset.favoriteId === focused.dataset.favoriteId,
      );
      const selector = active?.tagName === "A" ? "a" : "[data-favorite-remove]";
      current?.querySelector<HTMLElement>(selector)?.focus();
    }
  };

  clear.addEventListener("click", () => {
    void commit(
      store.clear,
      feedback,
      t("Lista de favoritos limpa.", "Favorites list cleared."),
      () => heading.focus(),
    );
  });
}

window.addEventListener("pageshow", refresh);
window.addEventListener("storage", (event) => {
  if (event.key === key || event.key === null) refresh();
});
refresh();
