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
      status.textContent =
        "Os dados mudaram em outra página. O histórico desta aba foi reiniciado.";
      return;
    }
    const target = reverse ? item.before : item.after;
    saveWorkspace(target);
    from.pop();
    to.push(item);
    selected.clear();
    load();
    status.textContent = reverse
      ? "Última alteração desfeita."
      : "Alteração refeita.";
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
  get("[data-diagnosis]").textContent = diagnosis(report, analysisMonth.value);
  const host = get("[data-trends]");
  host.replaceChildren();
  const max = Math.max(1, ...recent.flatMap((x) => [x.income, x.expense]));
  for (const row of recent) {
    const section = document.createElement("p");
    section.append(row.month + " · Saldo " + currency.format(row.balance));
    for (const [label, value] of [
      ["Receitas", row.income],
      ["Despesas", row.expense],
    ] as const) {
      const meter = document.createElement("meter");
      meter.max = max;
      meter.value = value;
      meter.setAttribute("aria-label", label + " em " + row.month);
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
      ? "Receita média por mês (ao menos dois anos registrados): " +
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
      : "Para analisar sazonalidade, registre o mesmo mês em pelo menos dois anos.";
    host.append(p);
  }
}

const selected = new Set<string>();
const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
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
const updateUnit = () => {
  unit.textContent =
    unitFor(kind.value) ??
    (moneyType(kind.value) ? "Valor em reais" : "Valor numérico, se aplicável");
  amount.required = Boolean(unitFor(kind.value) || moneyType(kind.value));
};
kind.onchange = updateUnit;
updateUnit();
function showError() {
  status.textContent =
    "Não foi possível concluir. Confira os dados e o espaço disponível no navegador.";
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
    status.textContent = "Dados locais atualizados.";
    return true;
  } catch {
    showError();
    return false;
  }
}
function render() {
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
    ? late + " vencidas · " + soon + " com vencimento nos próximos 7 dias"
    : "";
  renderAnalysis(records);
  get<HTMLButtonElement>("[data-undo]").disabled = !undo.length;
  get<HTMLButtonElement>("[data-redo]").disabled = !redo.length;
  const trash = get("[data-trash]");
  trash.replaceChildren();
  for (const item of all.filter((i) => i.deleted)) {
    const restore = document.createElement("button");
    restore.type = "button";
    restore.textContent = "Restaurar " + item.name;
    restore.onclick = () =>
      update((d) => {
        const r = profile(d).records.find((x) => x.id === item.id);
        if (r) delete r.deleted;
      });
    const erase = document.createElement("button");
    erase.type = "button";
    erase.textContent = "Excluir definitivamente";
    erase.onclick = () => {
      if (confirm("Excluir definitivamente " + item.name + "?")) {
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
  if (!trash.children.length) trash.textContent = "Lixeira vazia.";

  const summary = get("[data-summary]");
  summary.textContent =
    records.length + " registros no perfil " + data.active + ".";
  const incoming = records
    .filter((x) => ["Venda", "Receita rural", "Receita"].includes(x.kind))
    .reduce((sum, x) => sum + (x.value ?? 0), 0);
  const outgoing = records
    .filter((x) => ["Despesa", "Custo rural"].includes(x.kind))
    .reduce((sum, x) => sum + (x.value ?? 0), 0);
  if (center === "negocios" || center === "agro" || center === "poupa")
    summary.append(
      " Saldo registrado: " + currency.format(incoming - outgoing) + ".",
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
      " Aportes líquidos: " + currency.format(contributions) + ".",
    );
    if (last && last.value !== null)
      summary.append(
        " Último patrimônio informado: " + currency.format(last.value) + ".",
      );
  }
  const query = filter.value.trim().toLocaleLowerCase("pt-BR");
  const host = get("[data-records]");
  host.replaceChildren();
  get("[data-comparison]").replaceChildren();
  for (const item of records.filter((x) =>
    (x.name + " " + x.kind + " " + x.date)
      .toLocaleLowerCase("pt-BR")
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
          : item.value.toLocaleString("pt-BR") +
            " " +
            (unitFor(item.kind) ?? "");
    paragraph.textContent = [item.date, item.kind, value]
      .filter(Boolean)
      .join(" · ");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Mover para lixeira";
    remove.setAttribute("aria-label", "Excluir " + item.name);
    remove.onclick = () => {
      if (confirm("Excluir " + item.name + "?")) {
        selected.delete(item.id);
        update((d) => {
          const p = profile(d);
          const entry = p.records.find((r) => r.id === item.id);
          if (entry) entry.deleted = true;
        });
      }
    };
    row.append(name, paragraph);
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
      label.append(check, " Concluído");
      row.append(label);
    }

    if (item.snapshot) {
      const details = document.createElement("details");
      const heading = document.createElement("summary");
      heading.textContent = "Ver resultado";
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
          status.textContent = "Selecione até quatro cenários.";
        }
      };
      label.append(check, " Comparar " + item.name);
      row.append(label);
    }
    row.append(remove);
    host.append(row);
  }
  if (!host.children.length) host.textContent = "Nenhum registro para exibir.";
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
        if (file.size > 2e6) throw Error("O arquivo excede 2 MB.");
        const format = file.name.toLowerCase().endsWith(".ofx")
          ? "ofx"
          : file.name.toLowerCase().endsWith(".csv")
            ? "csv"
            : null;
        if (!format) throw Error("Escolha um arquivo CSV ou OFX.");
        const entries = parseStatement(await file.text(), format);
        const target = readWorkspace().active;
        if (
          !confirm(
            "Importar " +
              entries.length +
              " movimentações para " +
              target +
              " neste navegador?",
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
            " movimentações importadas. " +
            (entries.length - imported) +
            " já constavam no perfil.";
      } catch (err) {
        status.textContent =
          err instanceof Error ? err.message : "Falha ao importar.";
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
    const name = prompt("Nome do novo perfil local")?.trim();
    if (!name) return;
    if (name.length > 40 || data.profiles.some((p) => p.name === name)) {
      status.textContent = "Escolha um nome exclusivo com até 40 caracteres.";
      return;
    }
    selected.clear();
    update((d) => {
      d.profiles.push({ name, records: [] });
      d.active = name;
    });
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    try {
      const before = readWorkspace();
      addRecord({
        center,
        kind: kind.value,
        name: String(fields.get("name")).trim(),
        date: date.value,
        value: amount.value === "" ? null : amount.valueAsNumber,
      });
      remember(before, readWorkspace());
      form.reset();
      date.value = localDay();
      updateUnit();
      if (load()) status.textContent = "Registro salvo.";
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
        JSON.stringify({ schema: 1, workspace: readWorkspace() }),
        password.value,
      );
      download(
        "centrais-protegidas.json",
        JSON.stringify(encrypted),
        "application/json",
      );
      status.textContent = "Backup criptografado exportado.";
    } catch (error) {
      status.textContent =
        error instanceof Error
          ? error.message
          : "Não foi possível proteger o backup.";
    } finally {
      password.value = "";
      button.disabled = false;
    }
  };
  get("[data-backup]").onclick = () =>
    download(
      "centrais-simula-e-poupa.json",
      JSON.stringify({ schema: 1, workspace: readWorkspace() }, null, 2),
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
      if (parsed.schema !== 1) throw Error();
      const restored = validate(parsed.workspace);
      if (
        confirm(
          "Substituir todos os perfis e registros das centrais pelo backup?",
        )
      ) {
        saveWorkspace(restored);
        undo.length = redo.length = 0;
        selected.clear();
        if (load()) status.textContent = "Backup restaurado.";
      }
    } catch {
      showError();
    } finally {
      input.value = "";
      password.value = "";
    }
  };
  get("[data-clear]").onclick = () => {
    if (confirm("Apagar todos os registros deste perfil nas centrais?")) {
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
        "Data",
        "Tipo",
        "Descrição",
        "Valor",
        "Medida da simulação",
        "Resultado",
      ],
      ...profile(data)
        .records.filter((x) => x.center === center && !x.deleted)
        .flatMap((x) =>
          x.snapshot
            ? x.snapshot.rows.map(([metric, value]) => [
                x.date,
                x.kind,
                x.name,
                "",
                metric,
                value,
              ])
            : [[x.date, x.kind, x.name, x.value, "", ""]],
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
    caption.textContent = "Comparação de cenários";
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
    status.textContent = "Comparação pronta.";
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
