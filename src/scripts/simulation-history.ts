import {
  createSimulationHistory,
  simulationHistoryLimit,
  type HistoryInput,
  type HistoryTool,
  type HistoryWrite,
} from "../lib/simulation-history";

const messages = {
  unavailable: "O navegador bloqueou o armazenamento do histórico.",
  invalid: "O histórico gravado neste navegador está ilegível.",
  unsupported: "O histórico usa uma versão incompatível com esta página.",
  limit: `O histórico chegou a ${simulationHistoryLimit} simulações. Exclua uma para salvar outra.`,
  write: "Não foi possível alterar o histórico neste navegador.",
};
const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "medium",
});
const inputFormat = new Intl.NumberFormat("pt-BR", {
  useGrouping: false,
  maximumFractionDigits: 6,
});

export function formatSimulationInput(value: number | null) {
  return value === null ? "" : inputFormat.format(value);
}

export function mountSimulationHistory<T extends HistoryTool>(
  tool: T,
  summarize: (input: HistoryInput<T>) => string,
  restore: (input: HistoryInput<T>) => void,
) {
  const store = createSimulationHistory(
    () => window.localStorage,
    import.meta.env.BASE_URL,
    tool,
  );
  const root = document.querySelector<HTMLElement>(
    "[data-simulation-history]",
  )!;
  const heading = root.querySelector("h2")!;
  const content = root.querySelector<HTMLElement>("[data-history-content]")!;
  const save = root.querySelector<HTMLButtonElement>("[data-history-save]")!;
  const clear = root.querySelector<HTMLButtonElement>("[data-history-clear]")!;
  const list = root.querySelector<HTMLOListElement>("[data-history-list]")!;
  const empty = root.querySelector<HTMLElement>("[data-history-empty]")!;
  const status = root.querySelector<HTMLElement>("[data-history-status]")!;
  const prototype =
    root.querySelector<HTMLTemplateElement>("[data-history-row]")!;

  let current: HistoryInput<T> | undefined;
  let savedId: string | undefined;
  let pending = false;

  async function locked(action: () => HistoryWrite): Promise<HistoryWrite> {
    try {
      return navigator.locks
        ? await navigator.locks.request(store.key, action)
        : action();
    } catch {
      return { ok: false, reason: "write" };
    }
  }

  function render(snapshot = store.read()) {
    const ready = snapshot.state === "ready";
    const entries = ready ? snapshot.entries : [];
    const saved = entries.some((entry) => entry.id === savedId);
    if (!ready) status.textContent = messages[snapshot.state];
    else if (Object.values(messages).includes(status.textContent))
      status.textContent = "";
    empty.hidden = !ready || entries.length > 0;
    save.hidden = !current;
    save.textContent = saved ? "Simulação salva" : "Salvar simulação";
    save.setAttribute("aria-disabled", String(saved || !ready));
    clear.hidden =
      snapshot.state === "unavailable" ||
      (ready && entries.length === 0 && !snapshot.expired);

    const active = document.activeElement;
    const formerRow = active?.closest<HTMLLIElement>("[data-history-id]");
    const focusIndex = formerRow ? [...list.children].indexOf(formerRow) : -1;
    const rows = entries.map(({ id, savedAt, input }) => {
      const row = prototype.content.firstElementChild!.cloneNode(
        true,
      ) as HTMLLIElement;
      row.dataset.historyId = id;
      const date = new Date(savedAt);
      const dateLabel = dateFormat.format(date);
      const label = summarize(input);
      const time = row.querySelector("time")!;
      time.dateTime = date.toISOString();
      time.textContent = dateLabel;
      row.querySelector("[data-history-summary]")!.textContent = label;
      for (const [selector, action] of [
        ["open", "Reabrir"],
        ["remove", "Excluir"],
      ] as const) {
        row
          .querySelector(`[data-history-${selector}]`)!
          .setAttribute(
            "aria-label",
            `${action} simulação de ${dateLabel}. ${label}`,
          );
      }
      return row;
    });
    list.replaceChildren(...rows);
    list.hidden = rows.length === 0;
    content.hidden = false;
    if (formerRow) {
      const currentRow = rows.find(
        (row) => row.dataset.historyId === formerRow.dataset.historyId,
      );
      const neighbor = rows[Math.min(focusIndex, rows.length - 1)];
      const selector = active?.hasAttribute("data-history-open")
        ? "[data-history-open]"
        : "[data-history-remove]";
      (
        (currentRow ?? neighbor)?.querySelector<HTMLButtonElement>(selector) ??
        heading
      ).focus();
    }
  }

  async function refresh() {
    const snapshot = store.read();
    render(snapshot);
    if (snapshot.state === "ready" && snapshot.expired) {
      const result = await locked(store.prune);
      render();
      if (!result.ok) status.textContent = messages[result.reason];
    }
  }

  async function commit(action: () => HistoryWrite, done: () => void) {
    if (pending) return;
    pending = true;
    const result = await locked(action);
    pending = false;
    if (result.ok) {
      done();
      render();
    } else status.textContent = messages[result.reason];
  }

  save.addEventListener("click", () => {
    const input = current;
    if (!input || save.getAttribute("aria-disabled") === "true") return;
    let id: string;
    void commit(
      () => {
        id = crypto.randomUUID();
        return store.save(id, input);
      },
      () => {
        if (current === input) savedId = id;
        status.textContent = "Simulação salva neste navegador.";
      },
    );
  });

  clear.addEventListener("click", () => {
    void commit(store.clear, () => {
      status.textContent = "Histórico desta calculadora apagado.";
      if (document.activeElement === clear) heading.focus();
    });
  });

  list.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const id = event.target.closest("li")?.dataset.historyId;
    if (!id) return;
    if (event.target.hasAttribute("data-history-remove")) {
      void commit(
        () => store.remove(id),
        () => {
          status.textContent = "Simulação excluída.";
        },
      );
      return;
    }
    const snapshot = store.read();
    const entry =
      snapshot.state === "ready" &&
      snapshot.entries.find((item) => item.id === id);
    if (entry) {
      restore(entry.input);
      status.textContent = "Simulação reaberta com os parâmetros salvos.";
    } else {
      void refresh();
      if (snapshot.state === "ready")
        status.textContent = "Esta simulação já não está disponível.";
    }
  });

  window.addEventListener("pageshow", () => void refresh());
  window.addEventListener("storage", (event) => {
    if (event.key === store.key || event.key === null) void refresh();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void refresh();
  });
  void refresh();

  return {
    setInput(input?: HistoryInput<T>) {
      if (!current && !input) return;
      status.textContent = "";
      current = input;
      savedId = undefined;
      const snapshot = store.read();
      render(snapshot);
      if (snapshot.state === "ready" && snapshot.expired) void refresh();
    },
  };
}
