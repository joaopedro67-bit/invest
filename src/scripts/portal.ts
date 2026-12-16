import { portal, evaluate, display, type Field } from "../lib/portal";
import { getIndicator } from "../lib/series";
const form = document.querySelector<HTMLFormElement>("[data-portal]")!;
const tool = portal.find((t) => t.slug === form.dataset.portal)!;
const result = document.querySelector<HTMLElement>("[data-portal-result]")!;
const message = form.querySelector<HTMLElement>("[data-message]")!;
const inputs = Array.from(
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
    "fieldset input,fieldset select",
  ),
);
const sensitivity =
  document.querySelector<HTMLDetailsElement>("[data-sensitivity]")!;
const vary =
  sensitivity.querySelector<HTMLSelectElement>("#sensitivity-field")!;
const step = sensitivity.querySelector<HTMLInputElement>("#sensitivity-step")!;
const metric = sensitivity.querySelector<HTMLSelectElement>(
  "#sensitivity-metric",
)!;
const report = sensitivity.querySelector("[data-sensitivity-report]")!;
let baseline: number[] = [];
function sensitivityReport() {
  const index = Number(vary.value),
    field = tool.fields[index],
    delta = step.valueAsNumber;
  report.replaceChildren();
  if (!field || !step.validity.valid || !Number.isFinite(delta)) {
    report.textContent = "Informe uma variação positiva.";
    return;
  }
  if (field.integer && !Number.isInteger(delta)) {
    report.textContent = "Use uma variação inteira para este campo.";
    return;
  }
  const points = [
    baseline[index] - delta,
    baseline[index],
    baseline[index] + delta,
  ].map((value) => {
    try {
      return {
        value,
        result: evaluate(tool, baseline.with(index, value))[metric.value],
      };
    } catch {
      return { value, result: undefined };
    }
  });
  const max = Math.max(1, ...points.map((p) => Math.abs(p.result ?? 0)));
  for (const point of points) {
    const row = document.createElement("p");
    row.textContent =
      point.value.toLocaleString("pt-BR", { maximumFractionDigits: 6 }) +
      " · " +
      (point.result === undefined
        ? "Fora dos limites do cálculo"
        : display(metric.value, point.result));
    if (point.result !== undefined) {
      const bar = document.createElement("meter");
      bar.max = max;
      bar.value = Math.abs(point.result);
      bar.setAttribute("aria-label", "Magnitude do resultado");
      row.append(" ", bar);
    }
    report.append(row);
  }
}
sensitivity.addEventListener("input", sensitivityReport);
const remember = form.querySelector<HTMLInputElement>("[data-remember-draft]")!;
const draftMessage = form.querySelector("[data-draft-message]")!;
const draftKey = "sep:draft:" + location.pathname;
if (window.self !== window.top) {
  remember.closest("label")!.hidden = true;
} else {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(draftKey) ?? "null");
    if (
      Array.isArray(saved) &&
      saved.length === inputs.length &&
      saved.every(
        (v, i) =>
          typeof v === "string" &&
          v.length <= 24 &&
          (inputs[i] instanceof HTMLSelectElement
            ? Array.from(inputs[i].options).some((o) => o.value === v)
            : /^[0-9., -]*$/.test(v)),
      )
    ) {
      remember.checked = true;
      inputs.forEach((input, i) => (input.value = saved[i]));
    }
  } catch {
    draftMessage.textContent = "Rascunho local indisponível.";
  }
  function rememberDraft() {
    try {
      if (remember.checked)
        localStorage.setItem(
          draftKey,
          JSON.stringify(inputs.map((f) => f.value)),
        );
      else localStorage.removeItem(draftKey);
    } catch {
      draftMessage.textContent = "Não foi possível gravar o rascunho.";
    }
  }
  remember.onchange = rememberDraft;
  for (const input of inputs) input.addEventListener("input", rememberDraft);
  form.addEventListener("reset", () => queueMicrotask(rememberDraft));
}
const monetary = (f: Field) => f.label.endsWith("(R$)");
function parse(raw: string, f: Field) {
  const v = raw.trim();
  if (
    !/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,6})?$/.test(v) ||
    (monetary(f) && /,\d{3}/.test(v))
  )
    return NaN;
  return Number(v.replaceAll(".", "").replace(",", "."));
}
inputs.forEach((input, i) => {
  const f = tool.fields[i];
  input.addEventListener("blur", () => {
    const n = parse(input.value, f);
    if (!f.options && Number.isFinite(n) && n >= f.min && n <= f.max)
      input.value = n.toLocaleString("pt-BR", {
        minimumFractionDigits: monetary(f) ? 2 : 0,
        maximumFractionDigits: 6,
      });
  });
  const button = input.parentElement?.querySelector("button");
  button?.addEventListener("click", async () => {
    if (button.dataset.import === "minimum") {
      input.value = "1.621,00";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      message.textContent =
        "Salário mínimo nacional de 2026 · Decreto 12.797/2025";
      return;
    }
    button.disabled = true;
    const initial = input.value;
    const data = await getIndicator(Number(button.dataset.import));
    button.disabled = false;
    if (initial !== input.value) return;
    if (!data) {
      message.textContent = "Série indisponível. Informe uma taxa manualmente.";
      return;
    }
    input.value = data.value.toLocaleString("pt-BR", {
      maximumFractionDigits: 6,
    });
    input.dispatchEvent(new Event("input", { bubbles: true }));
    message.textContent =
      "BCB · " +
      data.date +
      (data.offline ? " · Consulta anterior" : "") +
      " · Taxa anual editável. Confira as condições do produto.";
  });
});
form.querySelector("fieldset")!.disabled = false;
for (const event of ["input", "reset"])
  form.addEventListener(event, () => {
    sensitivity.hidden = true;
    result.hidden = true;
    message.textContent = "";
  });
form.addEventListener("submit", (e) => {
  e.preventDefault();
  result.hidden = true;
  try {
    const values = inputs.map((el, i) => {
      const f = tool.fields[i],
        x = parse(el.value, f);
      if (
        !Number.isFinite(x) ||
        x < f.min ||
        x > f.max ||
        (f.integer && !Number.isInteger(x))
      ) {
        el.focus();
        throw Error(
          f.label +
            " · Informe " +
            (f.integer ? "um inteiro" : "um valor") +
            " entre " +
            f.min.toLocaleString("pt-BR", { maximumFractionDigits: 6 }) +
            " e " +
            f.max.toLocaleString("pt-BR") +
            (monetary(f) ? ", com até duas casas decimais." : "."),
        );
      }
      return x;
    });
    const rows = evaluate(tool, values);
    baseline = values;
    metric.replaceChildren(
      ...Object.keys(rows).map((label) => new Option(label, label)),
    );
    if (vary.options.length) {
      sensitivity.hidden = false;
      sensitivityReport();
    }

    const dl = result.querySelector("dl")!;
    dl.replaceChildren();
    for (const [key, value] of Object.entries(rows)) {
      const dt = document.createElement("dt"),
        dd = document.createElement("dd");
      dt.textContent = key;
      dd.textContent = display(key, value);
      dl.append(dt, dd);
    }
    message.textContent = "";
    result.hidden = false;
    result.querySelector("h2")!.focus();
  } catch (err) {
    message.textContent =
      err instanceof Error ? err.message : "Revise os dados.";
  }
});
