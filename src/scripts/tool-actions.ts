const box = document.querySelector<HTMLElement>("[data-toolkit]");
if (box) setup(box);
function setup(box: HTMLElement) {
  const find = (s: string) => box.querySelector<HTMLElement>(s)!;
  const form = document.querySelector<HTMLFormElement>("main form")!;
  const result = document.querySelector<HTMLElement>(
    "[data-portal-result],[data-planning-result],[data-compound-result],[data-goal-result],[data-calculation-result]",
  )!;
  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input,select"),
  );
  const auto = box.querySelector<HTMLInputElement>("[data-auto]")!;
  const status = find("[role=status]");
  const title = document.querySelector("h1")!.textContent.trim();
  const key = "sep:scenarios:" + location.pathname;
  const recent = "sep:recent:" + import.meta.env.BASE_URL;
  type Row = [string, string];
  type Entry = { at: number; inputs: string[]; rows: Row[] };
  let rows: Row[] = [],
    previous: Row[] = [],
    entries: Entry[] = [];
  const get = (k: string) => JSON.parse(localStorage.getItem(k) || "[]");
  function warn() {
    status.textContent =
      "Armazenamento local indisponível. Os cálculos continuam funcionando.";
  }
  function historyList() {
    const host = find("[data-records]");
    host.replaceChildren();
    if (!entries.length) host.textContent = "Sem cenários salvos.";
    for (const item of entries) {
      const button = document.createElement("button");
      button.textContent =
        "Abrir " +
        new Date(item.at).toLocaleString("pt-BR") +
        " · " +
        item.rows[0][1];
      button.onclick = () => {
        fields.forEach((field, i) => {
          field.value = item.inputs[i];
          for (const ev of ["input", "change"])
            field.dispatchEvent(new Event(ev, { bubbles: true }));
        });
        form.requestSubmit();
      };
      host.append(button);
    }
  }
  try {
    auto.checked = localStorage.getItem(key + ":auto") === "1";
    const saved = get(key);
    if (Array.isArray(saved)) {
      entries = saved
        .filter(
          (x) =>
            x &&
            x.at > Date.now() - 2592000000 &&
            x.at <= Date.now() &&
            Array.isArray(x.inputs) &&
            x.inputs.length === fields.length &&
            x.inputs.every((v: unknown) => typeof v === "string") &&
            Array.isArray(x.rows) &&
            x.rows.length &&
            x.rows.every(
              (row: unknown) =>
                Array.isArray(row) &&
                row.length === 2 &&
                row.every((v) => typeof v === "string"),
            ),
        )
        .slice(0, 10);
      if (saved.length !== entries.length)
        localStorage.setItem(key, JSON.stringify(entries));
    }
  } catch {
    warn();
  }
  historyList();
  auto.onchange = () => {
    try {
      localStorage.setItem(key + ":auto", auto.checked ? "1" : "0");
    } catch {
      auto.checked = false;
      warn();
    }
  };
  function save() {
    if (!rows.length) return;
    const inputs = fields.map((f) => f.value);
    const next = [
      { at: Date.now(), inputs, rows },
      ...entries.filter(
        (e) => JSON.stringify(e.inputs) !== JSON.stringify(inputs),
      ),
    ].slice(0, 10);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      entries = next;
      historyList();
      status.textContent = "Cenário salvo neste navegador.";
    } catch {
      warn();
    }
  }
  find("[data-snapshot]").onclick = save;
  find("[data-erase]").onclick = () => {
    try {
      localStorage.removeItem(key);
      entries = [];
      historyList();
      status.textContent = "Histórico de cenários apagado.";
    } catch {
      warn();
    }
  };
  function render() {
    const tbody = find("tbody");
    tbody.replaceChildren();
    find("[data-previous]").hidden = !previous.length;
    const chart = find("[data-chart] div");
    chart.replaceChildren();
    const amounts: [string, number, string][] = [];
    for (const [label, value] of rows) {
      const row = document.createElement("tr");
      const cells = [label, value];
      if (previous.length)
        cells.push(previous.find((r) => r[0] === label)?.[1] ?? "—");
      for (const text of cells) {
        const td = document.createElement("td");
        td.textContent = text;
        row.append(td);
      }
      tbody.append(row);
      if (/^R\$\s*[\d.,]+$/.test(value)) {
        const n = Number(
          value
            .replace(/^R\$\s*/, "")
            .replaceAll(".", "")
            .replace(",", "."),
        );
        if (n > 0) amounts.push([label, n, value]);
      }
    }
    find("[data-chart]").hidden = amounts.length < 2;
    const scale = box.querySelector<HTMLSelectElement>("[data-scale]")!;
    scale.onchange = render;
    const max =
      scale.value === "sum"
        ? amounts.reduce((sum, x) => sum + x[1], 0)
        : Math.max(0, ...amounts.map((r) => r[1]));
    for (const [label, n, value] of amounts) {
      const meter = document.createElement("meter");
      meter.max = max;
      meter.value = n;
      meter.setAttribute("aria-label", label);
      meter.setAttribute("aria-valuetext", value);
      chart.append(label + " · " + value, meter);
    }
  }
  find("[data-compare]").onclick = () => {
    previous = rows;
    status.textContent =
      "Referência guardada. Altere os campos e calcule novamente.";
  };
  const text = () =>
    title +
    "\n" +
    rows.map((row) => row.join(": ")).join("\n") +
    "\nEstimativa educativa.";
  find("[data-copy-values]").onclick = async () => {
    try {
      await navigator.clipboard.writeText(text());
      status.textContent = "Resultados copiados.";
    } catch {
      status.textContent = "Selecione a tabela e copie manualmente.";
    }
  };
  if (result.querySelector("[data-copy]"))
    find("[data-copy-values]").hidden = true;
  find("[data-print]").onclick = () => window.print();
  find("[data-share]").onclick = () => {
    const message = confirm(
      "Incluir valores no WhatsApp? Escolha Cancelar para compartilhar apenas o link.",
    )
      ? text()
      : title;
    window.open(
      "https://wa.me/?text=" +
        encodeURIComponent(
          message + "\n" + location.origin + location.pathname,
        ),
      "_blank",
      "noopener,noreferrer",
    );
  };
  find("[data-csv]").onclick = () => {
    const csv = [
      ["Medida", "Atual", ...(previous.length ? ["Anterior"] : [])],
      ...Array.from(box.querySelectorAll("tbody tr"), (tr) =>
        Array.from(tr.children, (cell) => cell.textContent),
      ),
    ]
      .map((row) =>
        row
          .map(
            (s) =>
              '"' + s.replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"',
          )
          .join(";"),
      )
      .join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }),
    );
    link.download = "simulacao.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  function sync() {
    find("[data-export]").hidden = result.hidden;
    if (result.hidden) return;
    const values = result.querySelectorAll("dd");
    rows = Array.from(result.querySelectorAll("dt"), (term, i) => [
      term.textContent.trim(),
      values[i].textContent.trim(),
    ]);
    if (!rows.length) return;
    render();
    if (auto.checked) save();
    try {
      const old = get(recent);
      localStorage.setItem(
        recent,
        JSON.stringify(
          [
            location.pathname,
            ...old.filter((s: string) => s !== location.pathname),
          ].slice(0, 6),
        ),
      );
    } catch {
      /* recurso opcional */
    }
  }
  new MutationObserver(sync).observe(result, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
  new MutationObserver(sync).observe(result.querySelector("dl")!, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  if (form.hasAttribute("data-planning-tool")) {
    const reset = document.createElement("button");
    reset.type = "reset";
    reset.textContent = "Restaurar valores";
    form.append(reset);
    const clear = document.createElement("button");
    clear.type = "button";
    clear.textContent = "Limpar";
    clear.onclick = () => {
      form.querySelectorAll("input").forEach((el) => {
        el.value = "";
        el.dispatchEvent(new Event("input", { bubbles: true }));
      });
      result.hidden = true;
      form
        .querySelector("input:not(:disabled)")
        ?.scrollIntoView({ block: "center" });
    };
    form.append(clear);
    form.addEventListener("reset", () =>
      queueMicrotask(() => {
        for (const field of fields)
          if (field instanceof HTMLSelectElement)
            field.dispatchEvent(new Event("change", { bubbles: true }));
        result.hidden = true;
      }),
    );
  }
  for (const el of form.querySelectorAll<HTMLInputElement>(
    ".input-group input",
  )) {
    el.addEventListener("blur", () => {
      if (/^\d{1,10}(,\d{1,2})?$/.test(el.value))
        el.value = Number(el.value.replace(",", ".")).toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
        });
    });
  }
  result.after(box);
  box.hidden = false;
  sync();
}
