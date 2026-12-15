import { portal, evaluate, display, type Field } from "../lib/portal";
import { getIndicator } from "../lib/series";
const form = document.querySelector<HTMLFormElement>("[data-portal]")!;
const tool = portal.find((t) => t.slug === form.dataset.portal)!;
const result = document.querySelector<HTMLElement>("[data-portal-result]")!;
const message = form.querySelector<HTMLElement>("[data-message]")!;
const inputs = Array.from(
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input,select"),
);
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
