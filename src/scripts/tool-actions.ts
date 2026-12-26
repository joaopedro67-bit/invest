import { getPrivacyPreference } from "../lib/privacy-preferences";
import { track } from "./analytics";
import { addRecord, localDay, readWorkspace } from "../lib/workspace";
const english = document.documentElement.lang === "en-US";
const t = (pt: string, en: string) => (english ? en : pt);
const box = document.querySelector<HTMLElement>("[data-toolkit]");
if (box) setup(box);
function setup(box: HTMLElement) {
  const find = (s: string) => box.querySelector<HTMLElement>(s)!;
  const form = document.querySelector<HTMLFormElement>("main form")!;
  const result = document.querySelector<HTMLElement>(
    "[data-portal-result],[data-planning-result],[data-compound-result],[data-goal-result],[data-calculation-result],[data-results]",
  )!;
  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
      "input:not([data-remember-draft]),select",
    ),
  );
  const auto = box.querySelector<HTMLInputElement>("[data-auto]")!;
  const status = find("[role=status]");
  const title = document.querySelector("h1")!.textContent.trim();
  const key = "sep:scenarios:" + location.pathname;
  form.addEventListener("submit", (event) => {
    if (event.isTrusted && event.submitter) track("calculator_use");
  });
  const recent = "sep:recent:" + import.meta.env.BASE_URL;
  const logo = new Image();
  type Row = [string, string];
  type Entry = { at: number; inputs: string[]; rows: Row[] };
  let rows: Row[] = [],
    previous: Row[] = [],
    entries: Entry[] = [];
  const get = (k: string) => JSON.parse(localStorage.getItem(k) || "[]");
  function warn() {
    status.textContent = t(
      "Armazenamento local indisponível. Os cálculos continuam funcionando.",
      "Local storage unavailable. Calculations still work.",
    );
  }
  function historyList() {
    const host = find("[data-records]");
    host.replaceChildren();
    if (!entries.length)
      host.textContent = t("Sem cenários salvos.", "No saved scenarios.");
    for (const item of entries) {
      const actions = document.createElement("div");
      const button = document.createElement("button");
      button.textContent =
        t("Abrir ", "Open ") +
        new Date(item.at).toLocaleString(english ? "en-US" : "pt-BR") +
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
      const compare = document.createElement("button");
      compare.textContent = t("Comparar", "Compare");
      compare.setAttribute(
        "aria-label",
        t("Comparar cenário de ", "Compare scenario from ") +
          new Date(item.at).toLocaleString(english ? "en-US" : "pt-BR"),
      );
      compare.onclick = () => {
        previous = item.rows;
        render();
        status.textContent = t(
          "Cenário salvo selecionado como referência.",
          "Saved scenario selected as reference.",
        );
      };
      const remove = document.createElement("button");
      remove.textContent = t("Excluir", "Delete");
      remove.setAttribute(
        "aria-label",
        t("Excluir cenário de ", "Delete scenario from ") +
          new Date(item.at).toLocaleString(english ? "en-US" : "pt-BR"),
      );
      remove.onclick = () => {
        try {
          const next = entries.filter((entry) => entry !== item);
          localStorage.setItem(key, JSON.stringify(next));
          entries = next;
          historyList();
          host.querySelector("button")?.focus();
          status.textContent = t("Cenário excluído.", "Scenario deleted.");
        } catch {
          warn();
        }
      };
      actions.append(button, compare, remove);
      host.append(actions);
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
      status.textContent = t(
        "Cenário salvo neste navegador.",
        "Scenario saved in this browser.",
      );
    } catch {
      warn();
    }
  }
  find("[data-snapshot]").onclick = save;
  find("[data-send-to-center]").onclick = () => {
    if (!rows.length || result.hidden) return;
    const destination =
      box.querySelector<HTMLSelectElement>("[data-destination]")!;
    try {
      const active = readWorkspace().active;
      const name = destination.selectedOptions[0].text;
      if (
        !confirm(
          t("Salvar os resultados em ", "Save results to ") +
            name +
            t(" no perfil ", " in profile ") +
            active +
            "?",
        )
      )
        return;
      addRecord({
        center: destination.value,
        kind: "Simulação",
        name: title,
        date: localDay(),
        value: null,
        snapshot: { title, path: location.pathname, rows },
      });
      status.textContent =
        t("Resultado salvo em ", "Result saved to ") + name + ".";
    } catch {
      status.textContent = t(
        "Não foi possível salvar o resultado na central.",
        "Unable to save the result to the hub.",
      );
    }
  };
  find("[data-erase]").onclick = () => {
    try {
      localStorage.removeItem(key);
      entries = [];
      previous = [];
      historyList();
      if (rows.length && !result.hidden) render();
      status.textContent = t(
        "Histórico de cenários apagado.",
        "Scenario history cleared.",
      );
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
    }
    const metric = box.querySelector<HTMLSelectElement>("[data-chart-metric]")!;
    const read = (value: string) => {
      if (english) {
        const match = value
          .replaceAll("−", "-")
          .match(/^(-?)\s*\$?\s*([\d,.]+)/);
        return match ? Number(match[1] + match[2].replaceAll(",", "")) : NaN;
      }
      const match = value
        .replaceAll("−", "-")
        .match(/^(-?)\s*(?:R\$\s*)?([\d.,]+)/);
      return match
        ? Number(match[1] + match[2].replaceAll(".", "").replace(",", "."))
        : NaN;
    };
    const selected = metric.value;
    metric.replaceChildren(
      ...rows
        .filter(([, value]) => Number.isFinite(read(value)))
        .map(([label]) => new Option(label, label)),
    );
    if ([...metric.options].some((option) => option.value === selected))
      metric.value = selected;
    metric.onchange = render;
    const values = [
      [
        t("Atual", "Current"),
        rows.find(([label]) => label === metric.value)?.[1] ?? "",
      ],
      [
        t("Referência", "Reference"),
        previous.find(([label]) => label === metric.value)?.[1] ?? "",
      ],
    ].filter(([, value]) => Number.isFinite(read(value)));
    find("[data-chart]").hidden = values.length === 0;
    const max = Math.max(
      1e-9,
      ...values.map(([, value]) => Math.abs(read(value))),
    );
    for (const [label, value] of values) {
      const meter = document.createElement("meter");
      meter.max = max;
      meter.value = Math.abs(read(value));
      meter.setAttribute("aria-label", label + " · magnitude");
      meter.setAttribute("aria-valuetext", value);
      chart.append(label + " · " + value, meter);
    }
  }
  find("[data-compare]").onclick = () => {
    previous = rows;
    render();
    status.textContent = t(
      "Referência guardada. Altere os campos e calcule novamente.",
      "Reference saved. Change the inputs and calculate again.",
    );
  };
  const text = () =>
    title +
    "\n" +
    rows.map((row) => row.join(": ")).join("\n") +
    t("\nEstimativa educativa.", "\nEducational estimate.");
  find("[data-copy-values]").onclick = async () => {
    try {
      await navigator.clipboard.writeText(text());
      status.textContent = t("Resultados copiados.", "Results copied.");
    } catch {
      status.textContent = t(
        "Selecione a tabela e copie manualmente.",
        "Select the table and copy manually.",
      );
    }
  };
  if (result.querySelector("[data-copy]"))
    find("[data-copy-values]").hidden = true;

  const graph = box.querySelector<HTMLDetailsElement>("[data-chart]")!;
  let open = false;
  window.addEventListener("beforeprint", () => {
    open = graph.open;
    graph.open = true;
  });
  window.addEventListener("afterprint", () => {
    graph.open = open;
  });
  find("[data-print]").onclick = () => {
    if (!rows.length) return;
    const report = document.createElement("section");
    report.dataset.printSimulation = "";
    const heading = document.createElement("h1");
    heading.textContent = title;
    const list = document.createElement("dl");
    for (const [label, value] of rows) {
      const term = document.createElement("dt");
      const amount = document.createElement("dd");
      term.textContent = label;
      amount.textContent = value;
      list.append(term, amount);
    }
    report.append("Simula e Poupa", heading, list);
    document.body.append(report);
    window.addEventListener("afterprint", () => report.remove(), {
      once: true,
    });
    window.print();
  };
  async function exportImage(share: boolean) {
    if (!rows.length) return;
    if (!logo.src) {
      logo.src = import.meta.env.BASE_URL + "marca-v3/icone-192.png";
    }
    if (!logo.complete) await logo.decode().catch(() => undefined);
    const canvas = document.createElement("canvas");
    const scale = 2;
    canvas.width = 1200 * scale;
    canvas.height = (220 + rows.length * 72) * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      status.textContent = t(
        "Não foi possível gerar a imagem neste navegador.",
        "Unable to produce an image in this browser.",
      );
      return;
    }
    ctx.scale(scale, scale);
    ctx.fillStyle = "#07100b";
    ctx.fillRect(0, 0, 1200, canvas.height / scale);
    ctx.fillStyle = "#102319";
    ctx.fillRect(36, 36, 1128, canvas.height / scale - 72);
    ctx.fillStyle = "#83d889";
    ctx.font = "700 26px system-ui, sans-serif";
    if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, 72, 62, 65, 65);
    ctx.fillText("SIMULA E POUPA", logo.naturalWidth ? 153 : 72, 101);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 38px system-ui, sans-serif";
    ctx.fillText(title, 72, 158, 1056);
    ctx.font = "500 23px system-ui, sans-serif";
    rows.forEach(([label, value], index) => {
      const y = 218 + index * 72;
      ctx.fillStyle = "#d8e7dc";
      ctx.fillText(label, 72, y, 660);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "right";
      ctx.fillText(value, 1128, y, 365);
      ctx.textAlign = "left";
      ctx.strokeStyle = "#31533b";
      ctx.beginPath();
      ctx.moveTo(72, y + 20);
      ctx.lineTo(1128, y + 20);
      ctx.stroke();
    });
    ctx.fillStyle = "#a9c5ae";
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText(
      t(
        "simulaepoupa.com · Estimativa educativa · confira as premissas",
        "simulaepoupa.com · Educational estimate · check assumptions",
      ),
      72,
      canvas.height / scale - 70,
    );
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    );
    if (!blob) {
      status.textContent = t(
        "Não foi possível gerar a imagem.",
        "Unable to produce image.",
      );
      return;
    }
    const file = new File([blob], "resultado-simula-e-poupa.png", {
      type: "image/png",
    });
    if (share && navigator.share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ title, files: [file] });
        status.textContent = t("Imagem compartilhada.", "Image shared.");
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = file.name;
    track("file_download", { file_extension: "png" });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    status.textContent = t(
      "Imagem baixada. Você pode anexá-la ao compartilhar.",
      "Image downloaded. Attach it when sharing.",
    );
  }
  find("[data-image]").onclick = () => void exportImage(false);
  const shareImage = find("[data-share-image]");
  shareImage.hidden = !navigator.canShare?.({
    files: [new File([""], "resultado.png", { type: "image/png" })],
  });
  shareImage.onclick = () => void exportImage(true);
  const clean = location.origin + location.pathname;
  find("[data-link]").onclick = async () => {
    try {
      await navigator.clipboard.writeText(clean);
      track("simulation_share", { method: "copy_link" });
      status.textContent = t(
        "Link da simulação copiado.",
        "Simulation link copied.",
      );
    } catch {
      status.textContent =
        t("Copie este endereço manualmente. ", "Copy this address manually. ") +
        clean;
    }
  };
  if (location.hash.startsWith("#simular=")) {
    window.addEventListener(
      "load",
      () => {
        try {
          const raw = location.hash.slice(9);
          if (raw.length > 8192) throw Error();
          const data: unknown = JSON.parse(decodeURIComponent(raw));
          if (
            !Array.isArray(data) ||
            data.length !== fields.length ||
            !data.every(
              (v, i) =>
                typeof v === "string" &&
                v.length <= 100 &&
                (fields[i] instanceof HTMLSelectElement
                  ? Array.from(fields[i].options).some((o) => o.value === v)
                  : fields[i].maxLength === 60
                    ? /^[^<>]*$/.test(v)
                    : /^[0-9., -]*$/.test(v)),
            )
          )
            throw Error();
          auto.checked = false;
          fields.forEach((field, i) => {
            field.value = data[i];
            for (const event of ["input", "change"])
              field.dispatchEvent(new Event(event, { bubbles: true }));
          });
          form.requestSubmit();
        } catch {
          status.textContent = t(
            "Link de simulação inválido ou incompatível.",
            "Invalid or incompatible simulation link.",
          );
        }
      },
      { once: true },
    );
  }

  find("[data-share]").onclick = () => {
    track("simulation_share", { method: "whatsapp" });
    window.open(
      "https://wa.me/?text=" + encodeURIComponent(title + "\n" + clean),
      "_blank",
      "noopener,noreferrer",
    );
  };
  find("[data-csv]").onclick = () => {
    const csv = [
      [
        t("Medida", "Metric"),
        t("Atual", "Current"),
        ...(previous.length ? [t("Anterior", "Previous")] : []),
      ],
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
          .join(english ? "," : ";"),
      )
      .join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }),
    );
    link.download =
      (location.pathname.split("/").filter(Boolean).at(-1) ??
        "simula-e-poupa") + ".csv";
    track("file_download", { file_extension: "csv" });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  function sync(changed = false) {
    find("[data-export]").hidden = result.hidden;
    if (result.hidden) return;
    const values = result.querySelectorAll("dd");
    rows = Array.from(result.querySelectorAll("dt"), (term, i) => [
      term.textContent.trim(),
      values[i].textContent.trim(),
    ]);
    if (!rows.length) return;
    render();
    if (!changed) return;
    track("simulation_complete");
    if (auto.checked) save();
    try {
      if (getPrivacyPreference() !== "optional") return;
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
  const observer = new MutationObserver(() => sync(true));
  observer.observe(result, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
  observer.observe(result.querySelector("dl")!, {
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
  if (form.contains(result)) form.after(box);
  else result.after(box);
  box.hidden = false;
  sync();
}
