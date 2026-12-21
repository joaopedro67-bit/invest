import { recordKindEnglish, recordFieldEnglish } from "../data/record-copy.en";
import { recordFields, recordMeasures } from "../data/record-fields";
import { encryptBackup, decryptBackup } from "../lib/private-backup";
import { cashReport, diagnosis, seasonal } from "../lib/local-analysis";
import { parseStatement } from "../lib/statements";
import {
  addRecord,
  compatible,
  download,
  localDay,
  profile,
  readWorkspace,
  saveWorkspace,
  validate,
  type Workspace,
} from "../lib/workspace";
const english = document.documentElement.lang === "en-US";
const t = (pt: string, en: string) => (english ? en : pt);
const root = document.querySelector<HTMLElement>("[data-workspace]")!;
const get = <T extends HTMLElement>(selector: string) =>
  root.querySelector<T>(selector)!;
const center = root.dataset.workspace!;
const status = get("[data-status]");
const control = get("[data-controls]");
control.hidden = false;
const selector = get<HTMLSelectElement>("[data-profile]");
const form = get<HTMLFormElement>("[data-record-form]");
const filter = get<HTMLInputElement>("[data-filter]");
const unit = get("[data-unit]");
const date = form.elements.namedItem("date") as HTMLInputElement;
const kind = form.elements.namedItem("kind") as HTMLSelectElement;
const amount = form.elements.namedItem("value") as HTMLInputElement;
date.value = localDay();
let data: Workspace;
type Revision = { before: Workspace; after: Workspace };
const undo: Revision[] = [],
  redo: Revision[] = [];
const remember = (before: Workspace, after: Workspace) => {
  undo.push({ before, after: structuredClone(after) });
  if (undo.length > 8) undo.shift();
  redo.length = 0;
};
function revise(from: Revision[], to: Revision[], reverse: boolean) {
  try {
    const item = from.at(-1);
    if (!item) return;
    const expected = reverse ? item.after : item.before;
    if (JSON.stringify(readWorkspace()) !== JSON.stringify(expected)) {
      undo.length = redo.length = 0;
      load();
      status.textContent = t(
        "Os dados mudaram em outra página. O histórico desta aba foi reiniciado.",
        "Data changed in another page. This tab\u2019s history was reset.",
      );
      return;
    }
    const target = reverse ? item.before : item.after;
    saveWorkspace(target);
    from.pop();
    to.push(item);
    selected.clear();
    load();
    status.textContent = reverse
      ? t("Última alteração desfeita.", "Last change undone.")
      : t("Alteração refeita.", "Change redone.");
  } catch {
    showError();
  }
}
const analysisMonth = root.querySelector<HTMLInputElement>(
  "[data-analysis-month]",
);
if (analysisMonth) {
  analysisMonth.value = localDay().slice(0, 7);
  analysisMonth.onchange = () =>
    renderAnalysis(profile(data).records.filter((x) => x.center === center));
}
function renderAnalysis(items: ReturnType<typeof profile>["records"]) {
  if (!analysisMonth) return;
  const report = cashReport(items),
    recent = report.slice(-12);
  get("[data-diagnosis]").textContent = diagnosis(
    report,
    analysisMonth.value,
    english,
  );
  const host = get("[data-trends]");
  host.replaceChildren();
  const max = Math.max(1, ...recent.flatMap((x) => [x.income, x.expense]));
  for (const row of recent) {
    const section = document.createElement("p");
    section.append(
      row.month + t(" · Saldo ", " · Balance ") + currency.format(row.balance),
    );
    for (const [label, value] of [
      [t("Receitas", "Income"), row.income],
      [t("Despesas", "Expenses"), row.expense],
    ] as const) {
      const meter = document.createElement("meter");
      meter.max = max;
      meter.value = value;
      meter.setAttribute("aria-label", label + t(" em ", " on ") + row.month);
      section.append(
        document.createElement("br"),
        label + " " + currency.format(value) + " ",
        meter,
      );
    }
    host.append(section);
  }
  if (center === "agro" || center === "negocios") {
    const p = document.createElement("p");
    const summary = seasonal(report);
    p.textContent = summary.length
      ? t(
          "Receita média por mês (ao menos dois anos registrados): ",
          "Average monthly income (at least two years of records): ",
        ) +
        summary
          .map(
            (x) =>
              String(x.month).padStart(2, "0") +
              " · " +
              currency.format(x.average) +
              " (" +
              x.observations +
              ")",
          )
          .join(" | ")
      : t(
          "Para analisar sazonalidade, registre o mesmo mês em pelo menos dois anos.",
          "To analyze seasonality, record the same month in at least two years.",
        );
    host.append(p);
  }
}

const selected = new Set<string>();
const currency = new Intl.NumberFormat(english ? "en-US" : "pt-BR", {
  style: "currency",
  currency: english ? "USD" : "BRL",
});
const unitFor = (type: string) => type.match(/\((kg|cabeças|unidades)\)$/)?.[1];
const moneyType = (type: string) =>
  ![
    "Propriedade",
    "Produto",
    "Observação econômica",
    "Projeto",
    "Tarefa",
  ].includes(type) && !unitFor(type);
const extra = get("[data-extra-fields]");
let editing: string | undefined;
const lanes = ["A fazer", "Em andamento", "Concluído"];
function drawFields(values: Record<string, string> = {}) {
  extra.replaceChildren();
  for (const [key, title, type] of recordFields[kind.value] ?? []) {
    const label = document.createElement("label");
    const field =
      type === "text" && ["notes", "plan"].includes(key)
        ? document.createElement("textarea")
        : document.createElement("input");
    if (field instanceof HTMLInputElement) {
      field.type = type ?? "text";
      if (type === "number") {
        field.min = key === "rate" ? "-100" : "0";
        field.max = "1000000000";
        field.step = "any";
      }
      if (type === "date") {
        field.min = "1900-01-01";
        field.max = "9999-12-31";
      }
    }
    field.maxLength = 1600;
    field.name = "extra-" + key;
    field.value = values[key] ?? "";
    label.append(english ? (recordFieldEnglish[title] ?? title) : title, field);
    extra.append(label);
  }
}
const updateUnit = () => {
  const structured = Boolean(recordFields[kind.value]);
  amount.hidden = structured;
  unit.hidden = structured;
  amount.disabled = structured;
  drawFields();

  unit.textContent =
    unitFor(kind.value) ??
    (moneyType(kind.value)
      ? t("Valor em reais", "Amount in dollars")
      : t("Valor numérico, se aplicável", "Numeric value, if applicable"));
  amount.required =
    !structured && Boolean(unitFor(kind.value) || moneyType(kind.value));
};
kind.onchange = updateUnit;
updateUnit();
function showError() {
  status.textContent = t(
    "Não foi possível concluir. Confira os dados e o espaço disponível no navegador.",
    "Unable to complete the operation. Check the data and browser storage.",
  );
}
function update(action: (fresh: Workspace) => void) {
  try {
    const fresh = readWorkspace();
    const before = structuredClone(fresh);
    action(fresh);
    saveWorkspace(fresh);
    remember(before, fresh);
    data = fresh;
    render();
    status.textContent = t("Dados locais atualizados.", "Local data updated.");
    return true;
  } catch {
    showError();
    return false;
  }
}
function render() {
  document.dispatchEvent(new Event("sep:workspace-updated"));
  selector.replaceChildren(
    ...data.profiles.map((p) => new Option(p.name, p.name)),
  );
  selector.value = data.active;
  const all = profile(data).records.filter((i) => i.center === center);
  const records = all.filter((i) => !i.deleted);
  const today = localDay();
  const upcoming = new Date(today + "T00:00:00Z");
  upcoming.setUTCDate(upcoming.getUTCDate() + 7);
  const limit = upcoming.toISOString().slice(0, 10);
  const tasks = records.filter(
    (i) => (i.kind === "Tarefa" || i.kind === "Dívida") && !i.done,
  );
  const late = tasks.filter((i) => i.date < today).length;
  const soon = tasks.filter((i) => i.date >= today && i.date <= limit).length;
  get("[data-deadlines]").textContent = tasks.length
    ? late +
      t(" vencidas · ", " overdue \u00b7 ") +
      soon +
      t(" com vencimento nos próximos 7 dias", " due in the next 7 days")
    : "";
  renderAnalysis(records);
  get<HTMLButtonElement>("[data-undo]").disabled = !undo.length;
  get<HTMLButtonElement>("[data-redo]").disabled = !redo.length;
  const trash = get("[data-trash]");
  trash.replaceChildren();
  for (const item of all.filter((i) => i.deleted)) {
    const restore = document.createElement("button");
    restore.type = "button";
    restore.textContent = t("Restaurar ", "Restore ") + item.name;
    restore.onclick = () =>
      update((d) => {
        const r = profile(d).records.find((x) => x.id === item.id);
        if (r) delete r.deleted;
      });
    const erase = document.createElement("button");
    erase.type = "button";
    erase.textContent = t("Excluir definitivamente", "Delete permanently");
    erase.onclick = () => {
      if (
        confirm(
          t("Excluir definitivamente ", "Delete permanently ") +
            item.name +
            "?",
        )
      ) {
        update((d) => {
          const p = profile(d);
          p.records = p.records.filter((r) => r.id !== item.id);
        });
        undo.length = redo.length = 0;
        render();
      }
    };
    const row = document.createElement("p");
    row.append(restore, erase);
    trash.append(row);
  }
  if (!trash.children.length)
    trash.textContent = t("Lixeira vazia.", "Trash is empty.");

  const summary = get("[data-summary]");
  summary.textContent =
    records.length +
    t(" registros no perfil ", " records in profile ") +
    data.active +
    ".";
  const incoming = records
    .filter((x) => ["Venda", "Receita rural", "Receita"].includes(x.kind))
    .reduce((sum, x) => sum + (x.value ?? 0), 0);
  const outgoing = records
    .filter((x) => ["Despesa", "Custo rural"].includes(x.kind))
    .reduce((sum, x) => sum + (x.value ?? 0), 0);
  if (center === "negocios" || center === "agro" || center === "poupa")
    summary.append(
      t(" Saldo registrado: ", " Recorded balance: ") +
        currency.format(incoming - outgoing) +
        ".",
    );
  if (center === "investe") {
    const last = records
      .filter((x) => x.kind === "Avaliação patrimonial")
      .sort((a, b) => b.date.localeCompare(a.date))[0];
    const contributions = records.reduce(
      (sum, x) =>
        sum +
        (x.kind === "Aporte virtual"
          ? (x.value ?? 0)
          : x.kind === "Resgate virtual"
            ? -(x.value ?? 0)
            : 0),
      0,
    );
    summary.append(
      t(" Aportes líquidos: ", " Net contributions: ") +
        currency.format(contributions) +
        ".",
    );
    if (last && last.value !== null)
      summary.append(
        t(" Último patrimônio informado: ", " Latest asset value recorded: ") +
          currency.format(last.value) +
          ".",
      );
  }
  const locale = english ? "en-US" : "pt-BR";
  const query = filter.value.trim().toLocaleLowerCase(locale);
  const host = get("[data-records]");
  host.replaceChildren();
  get("[data-comparison]").replaceChildren();
  const columns = new Map(
    lanes.map((lane) => {
      const section = document.createElement("section");
      const heading = document.createElement("h3");
      heading.textContent = english ? (recordKindEnglish[lane] ?? lane) : lane;
      section.append(heading);
      return [lane, section];
    }),
  );
  const board = document.createElement("div");
  board.className = "record-board";
  if (center === "produtividade") {
    board.append(...columns.values());
    host.append(board);
  }

  for (const item of records.filter((x) =>
    (
      x.name +
      " " +
      (english ? (recordKindEnglish[x.kind] ?? x.kind) : x.kind) +
      " " +
      x.date +
      " " +
      Object.values(x.details ?? {}).join(" ")
    )
      .toLocaleLowerCase(locale)
      .includes(query),
  )) {
    const row = document.createElement("article");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const paragraph = document.createElement("p");
    const value =
      item.value === null
        ? ""
        : moneyType(item.kind)
          ? currency.format(item.value)
          : item.value.toLocaleString(locale) +
            " " +
            (english
              ? ((
                  { cabeças: "head", unidades: "units" } as Record<
                    string,
                    string
                  >
                )[unitFor(item.kind) ?? ""] ??
                unitFor(item.kind) ??
                "")
              : (unitFor(item.kind) ?? ""));
    paragraph.textContent = [
      item.date,
      english ? (recordKindEnglish[item.kind] ?? item.kind) : item.kind,
      value,
    ]
      .filter(Boolean)
      .join(" · ");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = t("Mover para lixeira", "Move to trash");
    remove.setAttribute("aria-label", t("Excluir ", "Delete ") + item.name);
    remove.onclick = () => {
      if (confirm(t("Excluir ", "Delete ") + item.name + "?")) {
        selected.delete(item.id);
        update((d) => {
          const p = profile(d);
          const entry = p.records.find((r) => r.id === item.id);
          if (entry) entry.deleted = true;
        });
      }
    };
    row.append(name, paragraph);
    for (const [key, title] of recordFields[item.kind] ?? []) {
      const value = item.details?.[key];
      if (!value) continue;
      const line = document.createElement("p");
      line.textContent =
        (english ? (recordFieldEnglish[title] ?? title) : title) + ": " + value;
      row.append(line);
    }
    for (const value of recordMeasures(item.kind, item.details)) {
      const line = document.createElement("p");
      line.textContent = value;
      row.append(line);
    }
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = t("Editar", "Edit");
    editButton.onclick = () => {
      const option = Array.from(kind.options).find(
        (x) => x.value === item.kind,
      );
      if (!option) {
        status.textContent = t(
          "Este registro é editado na ferramenta de origem.",
          "Edit this record in the original tool.",
        );
        return;
      }
      editing = item.id;
      kind.value = item.kind;
      const nameInput = form.elements.namedItem("name") as HTMLInputElement;
      nameInput.value = item.name;
      date.value = item.date;
      amount.value = item.value?.toString() ?? "";
      updateUnit();
      drawFields(item.details);
      get<HTMLButtonElement>("[data-save-entry]").textContent = t(
        "Salvar alteração",
        "Save changes",
      );
      get<HTMLButtonElement>("[data-cancel-entry]").hidden = false;
      nameInput.focus();
    };
    if (!item.snapshot) row.append(editButton);
    if (center === "documentos") {
      const print = document.createElement("button");
      print.type = "button";
      print.textContent = t("Imprimir documento", "Print document");
      print.onclick = async () => {
        const area = get("[data-print-document]");
        const copy = row.cloneNode(true) as HTMLElement;
        copy.querySelectorAll("button").forEach((x) => x.remove());
        area.replaceChildren(copy);
        const picker =
          document.querySelector<HTMLInputElement>("[data-print-logo]");
        const file = picker?.files?.[0];
        let uri: string | undefined;
        if (file) {
          if (
            !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
            file.size > 2_000_000
          ) {
            status.textContent = t(
              "Use uma imagem PNG, JPEG ou WebP de até 2 MB.",
              "Choose a PNG, JPEG or WebP image up to 2 MB.",
            );
            return;
          }
          uri = URL.createObjectURL(file);
          const logo = document.createElement("img");
          logo.src = uri;
          logo.alt = t("Logotipo informado", "Uploaded logo");
          logo.width = 120;
          try {
            await logo.decode();
            area.prepend(logo);
          } catch {
            URL.revokeObjectURL(uri);
            status.textContent = t(
              "Não foi possível abrir a imagem.",
              "Unable to open the image.",
            );
            return;
          }
        }

        area.hidden = false;
        document.body.classList.add("single-document");
        window.print();
        document.body.classList.remove("single-document");
        area.hidden = true;
        if (uri) URL.revokeObjectURL(uri);
      };
      row.append(print);
    }
    const lane = item.done
      ? "Concluído"
      : item.details?.stage === "Em andamento"
        ? "Em andamento"
        : "A fazer";
    if (center === "produtividade" && item.kind === "Tarefa") {
      const label = document.createElement("label");
      label.textContent = t("Coluna ", "Column ");
      const select = document.createElement("select");
      select.append(
        ...lanes.map(
          (x) => new Option(english ? (recordKindEnglish[x] ?? x) : x, x),
        ),
      );
      select.value = lane;
      select.onchange = () =>
        update((d) => {
          const task = profile(d).records.find((r) => r.id === item.id);
          if (task) {
            task.details = { ...task.details, stage: select.value };
            task.done = select.value === "Concluído";
          }
        });
      label.append(select);
      row.append(label);
    }

    if (item.kind === "Tarefa" || item.kind === "Dívida") {
      const label = document.createElement("label");
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = Boolean(item.done);
      check.onchange = () =>
        update((d) => {
          const task = profile(d).records.find((x) => x.id === item.id);
          if (task) task.done = check.checked;
        });
      label.append(check, t(" Concluído", " Done"));
      row.append(label);
    }

    if (item.snapshot) {
      const details = document.createElement("details");
      const heading = document.createElement("summary");
      heading.textContent = t("Ver resultado", "View result");
      details.append(heading);
      const dl = document.createElement("dl");
      for (const [label, value] of item.snapshot.rows) {
        const dt = document.createElement("dt"),
          dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        dl.append(dt, dd);
      }
      details.append(dl);
      row.append(details);
      const label = document.createElement("label"),
        check = document.createElement("input");
      check.type = "checkbox";
      check.checked = selected.has(item.id);
      check.onchange = () => {
        if (!check.checked) selected.delete(item.id);
        else if (selected.size < 4) selected.add(item.id);
        else {
          check.checked = false;
          status.textContent = t(
            "Selecione até quatro cenários.",
            "Select up to four scenarios.",
          );
        }
      };
      label.append(check, t(" Comparar ", " Compare ") + item.name);
      row.append(label);
    }
    row.append(remove);
    if (center === "produtividade" && item.kind === "Tarefa")
      columns.get(lane)!.append(row);
    else host.append(row);
  }
  if (!host.children.length)
    host.textContent = t(
      "Nenhum registro para exibir.",
      "No records to display.",
    );
}
function load() {
  try {
    data = readWorkspace();
    render();
    return true;
  } catch {
    showError();
    return false;
  }
}
if (load()) {
  get("[data-undo]").onclick = () => revise(undo, redo, true);
  get("[data-redo]").onclick = () => revise(redo, undo, false);
  const statement = root.querySelector<HTMLInputElement>("[data-statement]");
  if (statement)
    statement.onchange = async () => {
      const file = statement.files?.[0];
      try {
        if (!file) return;
        if (file.size > 2e6)
          throw Error(t("O arquivo excede 2 MB.", "The file exceeds 2 MB."));
        const format = file.name.toLowerCase().endsWith(".ofx")
          ? "ofx"
          : file.name.toLowerCase().endsWith(".csv")
            ? "csv"
            : null;
        if (!format)
          throw Error(
            t("Escolha um arquivo CSV ou OFX.", "Choose a CSV or OFX file."),
          );
        const entries = parseStatement(
          await file.text(),
          format,
          english ? "USD" : "BRL",
        );
        const target = readWorkspace().active;
        if (
          !confirm(
            t("Importar ", "Import ") +
              entries.length +
              t(" movimentações para ", " transactions into ") +
              target +
              t(" neste navegador?", " in this browser?"),
          )
        )
          return;
        let imported = 0;
        const ok = update((d) => {
          if (d.active !== target) throw Error();
          const records = profile(d).records;
          const signature = (
            date: string,
            name: string,
            type: string,
            value: number | null,
          ) => JSON.stringify([date, name, type, value]);
          const current = new Map<string, number>();
          const previous = new Map<string, number>();
          for (const r of records.filter((x) => x.center === "poupa")) {
            const key = signature(r.date, r.name, r.kind, r.value);
            previous.set(key, (previous.get(key) ?? 0) + 1);
          }
          for (const entry of entries) {
            const kind = entry.amount > 0 ? "Receita" : "Despesa",
              value = Math.abs(entry.amount);
            const key = signature(entry.date, entry.name, kind, value);
            const count = (current.get(key) ?? 0) + 1;
            current.set(key, count);
            if (count <= (previous.get(key) ?? 0)) continue;
            records.unshift({
              id: crypto.randomUUID(),
              center: "poupa",
              kind,
              name: entry.name,
              date: entry.date,
              value,
            });
            imported++;
          }
        });
        if (ok)
          status.textContent =
            imported +
            t(" movimentações importadas. ", " transactions imported. ") +
            (entries.length - imported) +
            t(" já constavam no perfil.", " were already in this profile.");
      } catch (err) {
        status.textContent =
          err instanceof Error
            ? english
              ? "Unable to import. Check the file format, currency, and dates."
              : err.message
            : t("Falha ao importar.", "Import failed.");
      } finally {
        statement.value = "";
      }
    };
  selector.onchange = () => {
    selected.clear();
    update((d) => {
      d.active = selector.value;
    });
  };
  filter.oninput = render;
  get("[data-create-profile]").onclick = () => {
    const name = prompt(
      t("Nome do novo perfil local", "Name of the new local profile"),
    )?.trim();
    if (!name) return;
    if (name.length > 40 || data.profiles.some((p) => p.name === name)) {
      status.textContent = t(
        "Escolha um nome exclusivo com até 40 caracteres.",
        "Choose a unique name of up to 40 characters.",
      );
      return;
    }
    selected.clear();
    update((d) => {
      d.profiles.push({ name, records: [] });
      d.active = name;
    });
  };
  get("[data-cancel-entry]").onclick = () => {
    editing = undefined;
    form.reset();
    date.value = localDay();
    updateUnit();
    get("[data-save-entry]").textContent = t("Salvar registro", "Save record");
    get("[data-cancel-entry]").hidden = true;
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    try {
      const before = readWorkspace();
      const details = Object.fromEntries(
        Array.from(fields)
          .filter(([key, v]) => key.startsWith("extra-") && String(v).trim())
          .map(([key, v]) => [key.slice(6), String(v).trim()]),
      );
      const entry = {
        center,
        kind: kind.value,
        name: String(fields.get("name")).trim(),
        date: date.value,
        value:
          amount.disabled || amount.value === "" ? null : amount.valueAsNumber,
        details,
      };
      if (editing) {
        const id = editing;
        if (
          !update((d) => {
            const target = profile(d).records.find((r) => r.id === id);
            if (!target || target.deleted) throw Error();
            Object.assign(target, entry, {
              details: {
                ...details,
                ...(target.details?.stage
                  ? { stage: target.details.stage }
                  : {}),
              },
            });
          })
        )
          return;
      } else {
        addRecord(entry);
        remember(before, readWorkspace());
      }
      editing = undefined;
      get("[data-save-entry]").textContent = t(
        "Salvar registro",
        "Save record",
      );
      get("[data-cancel-entry]").hidden = true;
      form.reset();
      date.value = localDay();
      updateUnit();
      if (load()) status.textContent = t("Registro salvo.", "Record saved.");
    } catch {
      showError();
    }
  };
  const password = get<HTMLInputElement>("[data-backup-password]");
  get<HTMLButtonElement>("[data-encrypted-backup]").onclick = async (event) => {
    const button = event.currentTarget as HTMLButtonElement;
    button.disabled = true;
    try {
      const encrypted = await encryptBackup(
        JSON.stringify({
          schema: 1,
          currency: english ? "USD" : "BRL",
          workspace: readWorkspace(),
        }),
        password.value,
      );
      download(
        t("centrais-protegidas.json", "encrypted-hubs-usd.json"),
        JSON.stringify(encrypted),
        "application/json",
      );
      status.textContent = t(
        "Backup criptografado exportado.",
        "Encrypted backup exported.",
      );
    } catch (error) {
      status.textContent =
        error instanceof Error
          ? english
            ? "Unable to encrypt the backup. Check the password and browser support."
            : error.message
          : t(
              "Não foi possível proteger o backup.",
              "Unable to encrypt the backup.",
            );
    } finally {
      password.value = "";
      button.disabled = false;
    }
  };
  get("[data-backup]").onclick = () =>
    download(
      t("centrais-simula-e-poupa.json", "simula-e-poupa-hubs-usd.json"),
      JSON.stringify(
        {
          schema: 1,
          currency: english ? "USD" : "BRL",
          workspace: readWorkspace(),
        },
        null,
        2,
      ),
      "application/json",
    );
  get<HTMLInputElement>("[data-import]").onchange = async (event) => {
    const input = event.currentTarget as HTMLInputElement;
    try {
      const file = input.files?.[0];
      if (!file) return;
      if (file.size > 5e6) throw Error();
      let parsed = JSON.parse(await file.text());
      if (parsed.schema === 2) {
        parsed = JSON.parse(await decryptBackup(parsed, password.value));
        password.value = "";
      }
      if (
        parsed.schema !== 1 ||
        (parsed.currency ?? "BRL") !== (english ? "USD" : "BRL")
      )
        throw Error();
      const restored = validate(parsed.workspace);
      if (
        confirm(
          t(
            "Substituir todos os perfis e registros das centrais pelo backup?",
            "Replace all hub profiles and records with this backup?",
          ),
        )
      ) {
        saveWorkspace(restored);
        undo.length = redo.length = 0;
        selected.clear();
        if (load())
          status.textContent = t("Backup restaurado.", "Backup restored.");
      }
    } catch {
      showError();
    } finally {
      input.value = "";
      password.value = "";
    }
  };
  get("[data-clear]").onclick = () => {
    if (
      confirm(
        t(
          "Apagar todos os registros deste perfil nas centrais?",
          "Delete all records for this profile across the hubs?",
        ),
      )
    ) {
      selected.clear();
      update((d) => {
        profile(d).records = [];
      });
    }
  };
  let restoreReport = false;
  const reportDetails = analysisMonth?.closest("details");
  window.addEventListener("beforeprint", () => {
    if (reportDetails) {
      restoreReport = reportDetails.open;
      reportDetails.open = true;
    }
  });
  window.addEventListener("afterprint", () => {
    if (reportDetails) reportDetails.open = restoreReport;
  });
  get("[data-print]").onclick = () => window.print();
  get("[data-csv]").onclick = () => {
    const encode = (value: unknown) =>
      '"' +
      String(value ?? "")
        .replace(/^(\s*[=+\-@])/, "'$1")
        .replaceAll('"', '""') +
      '"';
    const rows = [
      [
        t("Data", "Date"),
        t("Tipo", "Type"),
        t("Descrição", "Description"),
        t("Valor", "Amount"),
        t("Medida da simulação", "Simulation metric"),
        t("Resultado", "Result"),
      ],
      ...profile(data)
        .records.filter((x) => x.center === center && !x.deleted)
        .flatMap((x) =>
          x.snapshot
            ? x.snapshot.rows.map(([metric, value]) => [
                x.date,
                english ? (recordKindEnglish[x.kind] ?? x.kind) : x.kind,
                x.name,
                "",
                metric,
                value,
              ])
            : Object.entries(x.details ?? {}).length
              ? Object.entries(x.details ?? {}).map(([key, value]) => [
                  x.date,
                  english ? (recordKindEnglish[x.kind] ?? x.kind) : x.kind,
                  x.name,
                  x.value,
                  (recordFields[x.kind] ?? []).find((f) => f[0] === key)?.[1] ??
                    key,
                  value,
                ])
              : [
                  [
                    x.date,
                    english ? (recordKindEnglish[x.kind] ?? x.kind) : x.kind,
                    x.name,
                    x.value,
                    "",
                    "",
                  ],
                ],
        ),
    ];
    download(
      center + ".csv",
      "\uFEFF" + rows.map((r) => r.map(encode).join(";")).join("\r\n"),
      "text/csv;charset=utf-8",
    );
  };
  get("[data-compare]").onclick = () => {
    const records = profile(data).records.filter(
      (r) =>
        r.center === center && !r.deleted && r.snapshot && selected.has(r.id),
    );
    const first = records[0]?.snapshot;
    if (
      !first ||
      records.length < 2 ||
      records.some((r) => !compatible(first, r.snapshot!))
    ) {
      status.textContent =
        "Selecione entre dois e quatro resultados da mesma ferramenta com as mesmas medidas.";
      return;
    }
    const table = document.createElement("table");
    const caption = table.createCaption();
    caption.textContent = t("Comparação de cenários", "Scenario comparison");
    const header = table.createTHead().insertRow();
    for (const value of ["Medida", ...records.map((r) => r.name)]) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = value;
      header.append(th);
    }
    const body = table.createTBody();
    for (const [i, [label]] of first.rows.entries()) {
      const row = body.insertRow();
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.textContent = label;
      row.append(heading);
      for (const r of records)
        row.insertCell().textContent = r.snapshot!.rows[i][1];
    }
    get("[data-comparison]").replaceChildren(table);
    status.textContent = t("Comparação pronta.", "Comparison ready.");
  };
  window.addEventListener("storage", () => {
    selected.clear();
    undo.length = redo.length = 0;
    load();
  });
} else {
  control
    .querySelectorAll<HTMLButtonElement | HTMLInputElement | HTMLSelectElement>(
      "button,input,select",
    )
    .forEach((el) => (el.disabled = true));
}
